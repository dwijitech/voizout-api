const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const TaskSchema = new Schema({
    name: {
        type: String,
        required: 'Please enter the name of the task',
    },
    Created_date: {
        type: Date,
        default: Date.now,
    },
    status: {
      
            type: String,
            enum: ['gridview', 'fullscreen'],
    
        default: 'fullscreen',
    },
});

module.exports = mongoose.model('Task', TaskSchema);