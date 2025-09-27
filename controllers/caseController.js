const Case = require('../models/Case');
const Customer = require('../models/Customer');
const Activity = require('../models/Activity');

// @desc    Get all cases
// @route   GET /api/cases
// @access  Private
const getCases = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      status,
      priority,
      assignedTo,
      customer,
      category,
      search,
      sortBy = 'createdAt',
      sortOrder = 'desc'
    } = req.query;

    // Build query
    let query = {};
    
    if (status) {
      query.status = status;
    }
    
    if (priority) {
      query.priority = priority;
    }
    
    if (assignedTo) {
      query.assignedTo = assignedTo;
    }
    
    if (customer) {
      query.customer = customer;
    }
    
    if (category) {
      query.category = category;
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    const cases = await Case.find(query)
      .populate('customer', 'name email company')
      .populate('assignedTo', 'firstName lastName email')
      .sort(sort)
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Case.countDocuments(query);

    res.json({
      success: true,
      data: {
        cases,
        pagination: {
          current: parseInt(page),
          pages: Math.ceil(total / limit),
          total
        }
      }
    });
  } catch (error) {
    console.error('Get cases error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch cases',
      error: error.message
    });
  }
};

// @desc    Get single case
// @route   GET /api/cases/:id
// @access  Private
const getCase = async (req, res) => {
  try {
    const caseDoc = await Case.findById(req.params.id)
      .populate('customer', 'name email phone company')
      .populate('assignedTo', 'firstName lastName email role');

    if (!caseDoc) {
      return res.status(404).json({
        success: false,
        message: 'Case not found'
      });
    }

    // Get activities for this case
    const activities = await Activity.find({ case: req.params.id })
      .populate('user', 'firstName lastName')
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      data: {
        case: caseDoc,
        activities
      }
    });
  } catch (error) {
    console.error('Get case error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch case',
      error: error.message
    });
  }
};

// @desc    Create new case
// @route   POST /api/cases
// @access  Private
const createCase = async (req, res) => {
  try {
    // Verify customer exists
    const customer = await Customer.findById(req.body.customer);
    if (!customer) {
      return res.status(400).json({
        success: false,
        message: 'Customer not found'
      });
    }

    const caseData = {
      ...req.body,
      assignedTo: req.body.assignedTo || req.user._id
    };

    const caseDoc = await Case.create(caseData);

    // Create activity log
    await Activity.create({
      type: 'case_update',
      title: 'Case created',
      description: `New case "${caseDoc.title}" was created`,
      customer: caseDoc.customer,
      case: caseDoc._id,
      user: req.user._id,
      status: 'completed'
    });

    res.status(201).json({
      success: true,
      message: 'Case created successfully',
      data: { case: caseDoc }
    });
  } catch (error) {
    console.error('Create case error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create case',
      error: error.message
    });
  }
};

// @desc    Update case
// @route   PUT /api/cases/:id
// @access  Private
const updateCase = async (req, res) => {
  try {
    const caseDoc = await Case.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )
      .populate('customer', 'name email')
      .populate('assignedTo', 'firstName lastName email');

    if (!caseDoc) {
      return res.status(404).json({
        success: false,
        message: 'Case not found'
      });
    }

    // Create activity log
    await Activity.create({
      type: 'case_update',
      title: 'Case updated',
      description: `Case "${caseDoc.title}" was updated`,
      customer: caseDoc.customer,
      case: caseDoc._id,
      user: req.user._id,
      status: 'completed'
    });

    res.json({
      success: true,
      message: 'Case updated successfully',
      data: { case: caseDoc }
    });
  } catch (error) {
    console.error('Update case error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update case',
      error: error.message
    });
  }
};

// @desc    Resolve case
// @route   PUT /api/cases/:id/resolve
// @access  Private
const resolveCase = async (req, res) => {
  try {
    const { resolution } = req.body;

    const caseDoc = await Case.findByIdAndUpdate(
      req.params.id,
      {
        status: 'resolved',
        resolution,
        actualResolution: new Date()
      },
      { new: true, runValidators: true }
    )
      .populate('customer', 'name email')
      .populate('assignedTo', 'firstName lastName email');

    if (!caseDoc) {
      return res.status(404).json({
        success: false,
        message: 'Case not found'
      });
    }

    // Create activity log
    await Activity.create({
      type: 'case_update',
      title: 'Case resolved',
      description: `Case "${caseDoc.title}" was resolved`,
      customer: caseDoc.customer,
      case: caseDoc._id,
      user: req.user._id,
      status: 'completed'
    });

    res.json({
      success: true,
      message: 'Case resolved successfully',
      data: { case: caseDoc }
    });
  } catch (error) {
    console.error('Resolve case error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to resolve case',
      error: error.message
    });
  }
};

// @desc    Delete case
// @route   DELETE /api/cases/:id
// @access  Private
const deleteCase = async (req, res) => {
  try {
    const caseDoc = await Case.findById(req.params.id);

    if (!caseDoc) {
      return res.status(404).json({
        success: false,
        message: 'Case not found'
      });
    }

    // Only allow deletion of closed cases
    if (caseDoc.status !== 'closed') {
      return res.status(400).json({
        success: false,
        message: 'Only closed cases can be deleted'
      });
    }

    await Case.findByIdAndDelete(req.params.id);

    res.json({
      success: true,
      message: 'Case deleted successfully'
    });
  } catch (error) {
    console.error('Delete case error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete case',
      error: error.message
    });
  }
};

// @desc    Get case statistics
// @route   GET /api/cases/stats
// @access  Private
const getCaseStats = async (req, res) => {
  try {
    const stats = await Case.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const priorityStats = await Case.aggregate([
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    const totalCases = await Case.countDocuments();
    const avgResolutionTime = await Case.aggregate([
      {
        $match: {
          actualResolution: { $exists: true }
        }
      },
      {
        $project: {
          resolutionTime: {
            $divide: [
              { $subtract: ['$actualResolution', '$createdAt'] },
              1000 * 60 * 60 * 24 // Convert to days
            ]
          }
        }
      },
      {
        $group: {
          _id: null,
          avgTime: { $avg: '$resolutionTime' }
        }
      }
    ]);

    res.json({
      success: true,
      data: {
        totalCases,
        statusBreakdown: stats,
        priorityBreakdown: priorityStats,
        avgResolutionTime: avgResolutionTime[0]?.avgTime || 0
      }
    });
  } catch (error) {
    console.error('Get case stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch case statistics',
      error: error.message
    });
  }
};

module.exports = {
  getCases,
  getCase,
  createCase,
  updateCase,
  resolveCase,
  deleteCase,
  getCaseStats
};
