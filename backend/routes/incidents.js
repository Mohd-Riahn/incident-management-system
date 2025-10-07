const express = require('express');
const { body, validationResult } = require('express-validator');
const Incident = require('../models/Incident');
const auth = require('../middleware/auth');

const router = express.Router();

// Get all incidents for the logged-in user
router.get('/', auth, async (req, res) => {
  try {
    const incidents = await Incident.find({ reporter: req.user._id })
      .sort({ createdAt: -1 });
    
    res.json(incidents);
  } catch (error) {
    console.error('Get incidents error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single incident
router.get('/:id', auth, async (req, res) => {
  try {
    const incident = await Incident.findOne({
      _id: req.params.id,
      reporter: req.user._id
    });

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    res.json(incident);
  } catch (error) {
    console.error('Get incident error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new incident
router.post('/', auth, [
  body('incidentDetails').notEmpty().withMessage('Incident details are required'),
  body('priority').isIn(['High', 'Medium', 'Low']).withMessage('Priority must be High, Medium, or Low')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { incidentDetails, priority } = req.body;

    // Generate unique incident ID
    let incidentId;
    let isUnique = false;
    let attempts = 0;
    const maxAttempts = 10;

    while (!isUnique && attempts < maxAttempts) {
      incidentId = Incident.generateIncidentId();
      const existingIncident = await Incident.findOne({ incidentId });
      if (!existingIncident) {
        isUnique = true;
      }
      attempts++;
    }

    if (!isUnique) {
      return res.status(500).json({ message: 'Failed to generate unique incident ID' });
    }

    const incident = new Incident({
      incidentId,
      reporter: req.user._id,
      reporterName: req.user.name,
      incidentDetails,
      priority,
      status: 'Open'
    });

    await incident.save();

    res.status(201).json(incident);
  } catch (error) {
    console.error('Create incident error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update incident
router.put('/:id', auth, [
  body('incidentDetails').optional().notEmpty().withMessage('Incident details cannot be empty'),
  body('priority').optional().isIn(['High', 'Medium', 'Low']).withMessage('Priority must be High, Medium, or Low'),
  body('status').optional().isIn(['Open', 'In Progress', 'Closed']).withMessage('Status must be Open, In Progress, or Closed')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const incident = await Incident.findOne({
      _id: req.params.id,
      reporter: req.user._id
    });

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    // Check if incident is closed
    if (incident.status === 'Closed') {
      return res.status(400).json({ message: 'Cannot edit closed incidents' });
    }

    const { incidentDetails, priority, status } = req.body;

    if (incidentDetails) incident.incidentDetails = incidentDetails;
    if (priority) incident.priority = priority;
    if (status) incident.status = status;

    await incident.save();

    res.json(incident);
  } catch (error) {
    console.error('Update incident error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete incident
router.delete('/:id', auth, async (req, res) => {
  try {
    const incident = await Incident.findOne({
      _id: req.params.id,
      reporter: req.user._id
    });

    if (!incident) {
      return res.status(404).json({ message: 'Incident not found' });
    }

    await Incident.findByIdAndDelete(req.params.id);

    res.json({ message: 'Incident deleted successfully' });
  } catch (error) {
    console.error('Delete incident error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
