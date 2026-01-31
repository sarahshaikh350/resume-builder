import React from 'react';
import { useForm } from 'react-hook-form';

export default function ResumeForm({ onSave = () => {}, initialData = {} }) {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialData });

  const onSubmit = (data) => {
    onSave(data); 
  };

  return (
    <form 
      onSubmit={handleSubmit(onSubmit)} 
      className="max-w-lg mx-auto mt-6 p-6 bg-gray-800 rounded-lg shadow-lg"
    >
      <div className="mb-4">
        <input 
          {...register('title', { required: 'Title is required' })}
          type="text"
          placeholder="Resume Title"
          className="w-full p-2 border border-gray-600 rounded bg-gray-700 text-white"
        />
        {errors.title && <p className="text-red-500 text-sm">{errors.title.message}</p>}
      </div>

      <div className="mb-4">
        <input 
          {...register('name', { required: 'Name is required' })}
          type="text"
          placeholder="Full Name"
          className="w-full p-2 border border-gray-600 rounded bg-gray-700 text-white"
        />
        {errors.name && <p className="text-red-500 text-sm">{errors.name.message}</p>}
      </div>

      <div className="mb-4">
        <input 
          {...register('email', { 
            required: 'Email is required', 
            pattern: { value: /^\S+@\S+$/i, message: 'Invalid email' } 
          })}
          type="email"
          placeholder="Email"
          className="w-full p-2 border border-gray-600 rounded bg-gray-700 text-white"
        />
        {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
      </div>

      <div className="mb-4">
        <textarea 
          {...register('experience', { required: 'Experience is required' })}
          placeholder="Experience"
          rows="5"
          className="w-full p-2 border border-gray-600 rounded bg-gray-700 text-white"
        />
        {errors.experience && <p className="text-red-500 text-sm">{errors.experience.message}</p>}
      </div>

      <button 
        type="submit" 
        className="w-full bg-teal-400 text-gray-900 p-2 rounded hover:bg-teal-500 transition-colors"
      >
        Save Resume
      </button>
    </form>
  );
}
