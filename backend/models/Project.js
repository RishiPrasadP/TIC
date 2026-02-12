import mongoose from 'mongoose';

const projectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Project name is required'],
    trim: true
  },
  team: {
    type: String,
    required: [true, 'Team name is required'],
    trim: true
  },
  techStack: {
    type: String,
    required: [true, 'Tech stack is required'],
    trim: true
  },
  mentor: {
    type: String,
    required: [true, 'Mentor name is required'],
    trim: true
  },
  status: {
    type: String,
    enum: ['Planning', 'Development', 'Testing', 'Deployed', 'Completed'],
    default: 'Planning'
  },
  progress: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Project = mongoose.model('Project', projectSchema);

export default Project;
