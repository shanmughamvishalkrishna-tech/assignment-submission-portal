import Submission from '../models/Submission.js';
import User from '../models/User.js';
import Assignment from '../models/Assignment.js';

// @desc    Get all submissions
// @route   GET /api/submissions
// @access  Private/Admin
export const getSubmissions = async (req, res) => {
  try {
    const submissions = await Submission.findAll({
      include: [
        { model: User, as: 'student', attributes: ['name', 'email'] },
        { model: Assignment, as: 'assignment', attributes: ['title'] }
      ],
      order: [['createdAt', 'DESC']]
    });
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get submissions by assignment
// @route   GET /api/submissions/assignment/:id
// @access  Private
export const getSubmissionsByAssignment = async (req, res) => {
  try {
    let submissions;
    
    // If student, only get their own submissions. If admin, get all for this assignment.
    if (req.user.role === 'admin') {
      submissions = await Submission.findAll({
        where: { assignmentId: req.params.id },
        include: [{ model: User, as: 'student', attributes: ['name', 'email'] }],
        order: [['createdAt', 'DESC']]
      });
    } else {
      submissions = await Submission.findAll({ 
        where: { 
          assignmentId: req.params.id,
          studentId: req.user.id 
        },
        include: [{ model: User, as: 'student', attributes: ['name', 'email'] }]
      });
    }
    
    res.json(submissions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a submission
// @route   POST /api/submissions
// @access  Private/Student
export const createSubmission = async (req, res) => {
  try {
    const { assignment, content } = req.body;
    let fileUrl = '';

    if (req.file) {
      // Create url using the host
      const host = req.get('host');
      const protocol = req.protocol;
      fileUrl = `${protocol}://${host}/uploads/${req.file.filename}`;
    }

    // Check if already submitted
    const existingSubmission = await Submission.findOne({
      where: {
        assignmentId: assignment,
        studentId: req.user.id
      }
    });

    if (existingSubmission) {
      return res.status(400).json({ message: 'You have already submitted this assignment' });
    }

    const createdSubmission = await Submission.create({
      assignmentId: assignment,
      studentId: req.user.id,
      content,
      fileUrl,
    });

    res.status(201).json(createdSubmission);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Grade a submission
// @route   PUT /api/submissions/:id/grade
// @access  Private/Admin
export const gradeSubmission = async (req, res) => {
  try {
    const { grade, feedback } = req.body;

    const submission = await Submission.findByPk(req.params.id);

    if (submission) {
      submission.grade = grade;
      submission.feedback = feedback;

      const updatedSubmission = await submission.save();
      res.json(updatedSubmission);
    } else {
      res.status(404).json({ message: 'Submission not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
