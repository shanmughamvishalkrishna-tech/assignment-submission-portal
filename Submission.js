import { DataTypes } from 'sequelize';
import { sequelize } from '../config/db.js';
import Assignment from './Assignment.js';
import User from './User.js';

const Submission = sequelize.define('Submission', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false,
  },
  fileUrl: {
    type: DataTypes.STRING,
  },
  grade: {
    type: DataTypes.INTEGER,
  },
  feedback: {
    type: DataTypes.TEXT,
  },
}, {
  timestamps: true,
});

// Define associations
Submission.belongsTo(Assignment, { foreignKey: 'assignmentId', as: 'assignment' });
Submission.belongsTo(User, { foreignKey: 'studentId', as: 'student' });

Assignment.hasMany(Submission, { foreignKey: 'assignmentId' });
User.hasMany(Submission, { foreignKey: 'studentId' });

// Add _id for frontend compatibility
Submission.prototype.toJSON = function () {
  const values = { ...this.get() };
  values._id = values.id;
  // Also handle relations if they exist
  if (values.assignment) values.assignment._id = values.assignmentId;
  if (values.student) values.student._id = values.studentId;
  return values;
};

export default Submission;

