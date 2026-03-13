import mongoose, { Schema, InferSchemaType } from 'mongoose';

const formSchema = new Schema({
      title: {
        type: String,
        required: true,
        trim: true
      },
      description: {
        type: String,
        required: true,
        trim: true
      },
      status: {
        type: String,
        enum: ['pending', 'in-progress', 'completed'],
        default: 'pending',
        required: true
      },
      priority: {
        type: String,
        enum: ['low','meduim','high'],
        default: 'low',
        required: true
      },
      dueDate: {
        type: Date,
        required: true,
        default: Date.now    // was Date.now() which evaluates once at import time
      },
      user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
      }
}, { timestamps: true });


const Form = mongoose.models.Form || mongoose.model("Form", formSchema);

export type FormType = InferSchemaType<typeof formSchema>


export default Form;
