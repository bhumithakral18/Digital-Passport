const Request = require('../models/Request');
const { getAIGuidance } = require('../utils/aiHelper');

exports.createRequest = async (req, res) => {
  try {
    const { startupId, issueDescription, domain } = req.body;
    const userId = req.user.id;

    if (!startupId || !issueDescription || !domain) {
      return res.status(400).json({ success: false, message: 'All fields are required' });
    }

    const aiGuidance = await getAIGuidance(issueDescription);

    const newRequest = new Request({
      user: userId,
      startup: startupId,
      issueDescription,
      aiGuidance,
      domain,
      status: 'Pending'
    });

    await newRequest.save();
    res.status(201).json({ success: true, message: 'Request created successfully', data: newRequest });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getRequests = async (req, res) => {
  try {
    let query = {};
    if (req.user.role === 'user') {
      query.user = req.user.id;
    } else if (req.user.role === 'startup') {
      query.startup = req.user.startupId;
    }

    const requests = await Request.find(query);
    res.status(200).json({ success: true, data: requests });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.updateRequestStatus = async (req, res) => {
  try {
    const { requestId } = req.params;
    const { status } = req.body;

    const validStatuses = ['Pending', 'Accepted', 'In Progress', 'Completed', 'Rejected'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value' });
    }

    const updatedRequest = await Request.findByIdAndUpdate(
      requestId,
      { status },
      { new: true }
    );

    if (!updatedRequest) {
      return res.status(404).json({ success: false, message: 'Request not found' });
    }

    res.status(200).json({ 
      success: true, 
      message: `Request status updated to ${status} successfully`, 
      data: updatedRequest 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};