
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import toast from 'react-hot-toast';
import { registerUser } from '../../store/slices/authSlice';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import Logo from '../../components/ui/Logo';

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // Validation Schema
  const validationSchema = Yup.object({
    name: Yup.string()
      .min(2, 'Name must be at least 2 characters')
      .required('Full name is required'),
    email: Yup.string()
      .email('Invalid email address')
      .required('Email is required'),
    password: Yup.string()
      .min(8, 'Password must be at least 8 characters')
      .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
      .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
      .matches(/\d/, 'Password must contain at least one number')
      .matches(/[@$!%*?&]/, 'Password must contain at least one special character')
      .required('Password is required'),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref('password'), null], 'Passwords must match')
      .required('Confirm password is required'),
    acceptTerms: Yup.boolean()
      .oneOf([true], 'You must accept the terms and conditions')
  });

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const result = await dispatch(registerUser(values));
      if (registerUser.fulfilled.match(result)) {
        toast.success('Registration successful! Please check your email to verify your account.');
        // Navigate to email verification page
        navigate('/verify-email', { 
          state: { email: values.email, message: 'Please check your email and click the verification link.' }
        });
      } else {
        toast.error(result.payload || 'Registration failed');
      }
    } catch (err) {
      toast.error('Registration failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-indigo-100 flex items-center justify-center relative overflow-hidden">
      {/* Animated background shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md px-6">
        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all duration-300 ${
                  step >= stepNumber 
                    ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`flex-1 h-2 mx-4 rounded-full transition-all duration-300 ${
                    step > stepNumber 
                      ? 'bg-gradient-to-r from-purple-600 to-pink-600' 
                      : 'bg-gray-200'
                  }`}></div>
                )}
              </div>
            ))}
          </div>
          <div className="flex justify-between text-sm">
            <span className={step >= 1 ? 'text-purple-600 font-semibold' : 'text-gray-500'}>
              Personal Info
            </span>
            <span className={step >= 2 ? 'text-purple-600 font-semibold' : 'text-gray-500'}>
              Security
            </span>
            <span className={step >= 3 ? 'text-purple-600 font-semibold' : 'text-gray-500'}>
              Verification
            </span>
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden animate-fadeInUp">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-600 px-8 py-6 text-white">
            <div className="flex items-center justify-center mb-4">
              <Logo size="md" />
            </div>
            <h2 className="text-2xl font-bold text-center">Create your account</h2>
            <p className="text-center text-white/80 mt-2">
              Join thousands of teams already using AgileForge Pro
            </p>
          </div>

          {/* Form Content */}
          <div className="p-8">
            <Formik
              initialValues={{
                name: '',
                email: '',
                password: '',
                confirmPassword: '',
                acceptTerms: false
              }}
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ values, errors, isSubmitting }) => (
                <Form className="space-y-6">
                  {step === 1 && (
                    <div className="space-y-6 animate-fadeInUp">
                      <Field name="name">
                        {({ field, meta }) => (
                          <Input
                            {...field}
                            label="Full Name"
                            placeholder="John Doe"
                            error={meta.touched && meta.error ? meta.error : ''}
                            required
                          />
                        )}
                      </Field>

                      <Field name="email">
                        {({ field, meta }) => (
                          <Input
                            {...field}
                            type="email"
                            label="Email Address"
                            placeholder="john@example.com"
                            error={meta.touched && meta.error ? meta.error : ''}
                            required
                          />
                        )}
                      </Field>

                      <Button
                        type="button"
                        onClick={() => setStep(2)}
                        className="w-full"
                        disabled={!values.name || !values.email || errors.name || errors.email}
                      >
                        Continue
                      </Button>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-6 animate-fadeInUp">
                      <Field name="password">
                        {({ field, meta }) => (
                          <Input
                            {...field}
                            type="password"
                            label="Password"
                            placeholder="Create a strong password"
                            error={meta.touched && meta.error ? meta.error : ''}
                            required
                          />
                        )}
                      </Field>

                      <Field name="confirmPassword">
                        {({ field, meta }) => (
                          <Input
                            {...field}
                            type="password"
                            label="Confirm Password"
                            placeholder="Confirm your password"
                            error={meta.touched && meta.error ? meta.error : ''}
                            required
                          />
                        )}
                      </Field>

                      <div className="flex space-x-4">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => setStep(1)}
                          className="flex-1"
                        >
                          Back
                        </Button>
                        <Button
                          type="button"
                          onClick={() => setStep(3)}
                          className="flex-1"
                          disabled={!values.password || !values.confirmPassword || errors.password || errors.confirmPassword}
                        >
                          Continue
                        </Button>
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-6 animate-fadeInUp">
                      <div className="text-center">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">Almost there!</h3>
                        <p className="text-gray-600 mb-6">
                          Please accept our terms to complete your registration
                        </p>
                      </div>

                      <Field name="acceptTerms">
                        {({ field }) => (
                          <div className="flex items-start">
                            <input
                              {...field}
                              type="checkbox"
                              className="mt-1 h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                            />
                            <label className="ml-3 text-sm text-gray-700">
                              I agree to the{' '}
                              <a href="#" className="text-purple-600 hover:text-purple-500 font-medium">
                                Terms of Service
                              </a>{' '}
                              and{' '}
                              <a href="#" className="text-purple-600 hover:text-purple-500 font-medium">
                                Privacy Policy
                              </a>
                            </label>
                          </div>
                        )}
                      </Field>
                      <ErrorMessage name="acceptTerms" component="div" className="text-red-500 text-sm mt-1" />

                      <div className="flex space-x-4">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={() => setStep(2)}
                          className="flex-1"
                        >
                          Back
                        </Button>
                        <Button
                          type="submit"
                          className="flex-1"
                          isLoading={isSubmitting}
                          disabled={!values.acceptTerms}
                        >
                          Create Account
                        </Button>
                      </div>
                    </div>
                  )}
                </Form>
              )}
            </Formik>
          </div>
        </div>

        {/* Login Link */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <button 
              onClick={() => navigate('/login')} 
              className="text-purple-600 hover:text-purple-700 font-semibold transition-colors"
            >
              Sign in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;