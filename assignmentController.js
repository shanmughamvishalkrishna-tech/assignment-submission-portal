import Assignment from '../models/Assignment.js';

// @desc    Get all assignments
// @route   GET /api/assignments
// @access  Private
export const getAssignments = async (req, res) => {
  try {
    const assignments = await Assignment.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(assignments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create an assignment
// @route   POST /api/assignments
// @access  Private/Admin
export const createAssignment = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;

    const createdAssignment = await Assignment.create({
      title,
      description,
      dueDate,
    });

    res.status(201).json(createdAssignment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update an assignment
// @route   PUT /api/assignments/:id
// @access  Private/Admin
export const updateAssignment = async (req, res) => {
  try {
    const { title, description, dueDate } = req.body;

    const assignment = await Assignment.findByPk(req.params.id);

    if (assignment) {
      assignment.title = title || assignment.title;
      assignment.description = description || assignment.description;
      assignment.dueDate = dueDate || assignment.dueDate;

      const updatedAssignment = await assignment.save();
      res.json(updatedAssignment);
    } else {
      res.status(404).json({ message: 'Assignment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete an assignment
// @route   DELETE /api/assignments/:id
// @access  Private/Admin
export const deleteAssignment = async (req, res) => {
  try {
    const assignment = await Assignment.findByPk(req.params.id);

    if (assignment) {
      await assignment.destroy();
      res.json({ message: 'Assignment removed' });
    } else {
      res.status(404).json({ message: 'Assignment not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
