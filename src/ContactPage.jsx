import { useState } from "react";
import { 
  Send, 
  User, 
  Mail, 
  MessageSquare, 
  CheckCircle, 
  AlertCircle,
  ArrowLeft,
  Sparkles,
  Clock
} from "lucide-react";
import { Link } from "react-router-dom";

function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false,
    message: "",
    errors: {}
  });

  const [focusedField, setFocusedField] = useState(null);

  const validateForm = () => {
    const errors = {};
    const { name, email, message } = formData;

    if (!name.trim()) {
      errors.name = "Name is required";
    } else if (name.trim().length < 2) {
      errors.name = "Name must be at least 2 characters";
    }

    const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (!email) {
      errors.email = "Email is required";
    } else if (!email.match(emailPattern)) {
      errors.email = "Please enter a valid email address";
    }

    if (!message) {
      errors.message = "Message is required";
    } else if (message.length < 10) {
      errors.message = "Message must be at least 10 characters";
    } else if (message.length > 500) {
      errors.message = "Message must be less than 500 characters";
    }

    return errors;
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    // Clear field-specific error when user starts typing
    if (formStatus.errors[e.target.name]) {
      setFormStatus(prev => ({
        ...prev,
        errors: { ...prev.errors, [e.target.name]: "" }
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validateForm();

    if (Object.keys(errors).length > 0) {
      setFormStatus({
        submitted: true,
        success: false,
        message: "Please fix the errors below",
        errors
      });
      return;
    }

    // Simulate form submission
    setFormStatus({
      submitted: true,
      success: true,
      message: "Message sent successfully! We'll get back to you soon.",
      errors: {}
    });

    setFormData({
      name: "",
      email: "",
      message: "",
    });

    // Auto-hide success message after 5 seconds
    setTimeout(() => {
      setFormStatus(prev => ({ ...prev, submitted: false }));
    }, 5000);
  };

  const getCharacterCount = () => {
    const count = formData.message.length;
    const percentage = (count / 500) * 100;
    return { count, percentage };
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-indigo-900 to-purple-900">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute top-0 -right-4 w-72 h-72 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-8">
        {/* Back Button */}
        <Link 
          to="/" 
          className="inline-flex items-center gap-2 px-4 py-2 mb-8 text-purple-200/80 hover:text-white bg-white/5 backdrop-blur-lg rounded-xl border border-white/10 hover:bg-white/10 transition-all group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Tasks
        </Link>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Left Column - Contact Info */}
          <div className="space-y-8">
            {/* Header */}
            <div>
              <div className="inline-flex items-center justify-center p-3 bg-white/10 backdrop-blur-lg rounded-2xl mb-4 border border-white/20">
                <Sparkles className="w-8 h-8 text-yellow-300" />
              </div>
              <h1 className="text-5xl font-bold mb-3 bg-linear-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
                Get in Touch
              </h1>
              <p className="text-purple-200/80 text-lg">
                Have questions? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
              </p>
            </div>

            {/* Business Hours - Kept as it's relevant */}
            <div className="bg-white/5 backdrop-blur-lg rounded-xl p-6 border border-white/10">
              <div className="flex items-center gap-3 mb-4">
                <Clock className="w-5 h-5 text-purple-300" />
                <h3 className="text-white font-semibold">Business Hours</h3>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-purple-200/60">
                  <span>Monday - Friday</span>
                  <span className="text-white">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between text-purple-200/60">
                  <span>Saturday</span>
                  <span className="text-white">10:00 AM - 4:00 PM</span>
                </div>
                <div className="flex justify-between text-purple-200/60">
                  <span>Sunday</span>
                  <span className="text-white">Closed</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div className="bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                <Mail className="w-5 h-5 text-purple-300" />
                Send us a Message
              </h2>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              {/* Name Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-purple-200">
                  Your Name
                </label>
                <div className="relative">
                  <User className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                    focusedField === 'name' ? 'text-purple-400' : 'text-purple-300/50'
                  }`} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('name')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="John Doe"
                    className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-purple-200/40 focus:outline-none focus:ring-2 transition-all ${
                      formStatus.errors.name 
                        ? 'border-red-400/50 focus:ring-red-500' 
                        : 'border-white/10 focus:ring-purple-500'
                    }`}
                  />
                </div>
                {formStatus.errors.name && (
                  <p className="text-red-300 text-sm flex items-center gap-1 mt-1">
                    <AlertCircle className="w-4 h-4" />
                    {formStatus.errors.name}
                  </p>
                )}
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-purple-200">
                  Email Address
                </label>
                <div className="relative">
                  <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                    focusedField === 'email' ? 'text-purple-400' : 'text-purple-300/50'
                  }`} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('email')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="john@example.com"
                    className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-purple-200/40 focus:outline-none focus:ring-2 transition-all ${
                      formStatus.errors.email 
                        ? 'border-red-400/50 focus:ring-red-500' 
                        : 'border-white/10 focus:ring-purple-500'
                    }`}
                  />
                </div>
                {formStatus.errors.email && (
                  <p className="text-red-300 text-sm flex items-center gap-1 mt-1">
                    <AlertCircle className="w-4 h-4" />
                    {formStatus.errors.email}
                  </p>
                )}
              </div>

              {/* Message Input */}
              <div className="space-y-2">
                <label className="block text-sm font-medium text-purple-200">
                  Your Message
                </label>
                <div className="relative">
                  <MessageSquare className={`absolute left-3 top-4 w-5 h-5 transition-colors ${
                    focusedField === 'message' ? 'text-purple-400' : 'text-purple-300/50'
                  }`} />
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    onFocus={() => setFocusedField('message')}
                    onBlur={() => setFocusedField(null)}
                    placeholder="What would you like to tell us?"
                    rows="4"
                    className={`w-full pl-10 pr-4 py-3 bg-white/5 border rounded-xl text-white placeholder-purple-200/40 focus:outline-none focus:ring-2 transition-all resize-none ${
                      formStatus.errors.message 
                        ? 'border-red-400/50 focus:ring-red-500' 
                        : 'border-white/10 focus:ring-purple-500'
                    }`}
                  />
                </div>
                
                {/* Character Counter */}
                <div className="flex items-center justify-between mt-1">
                  <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all ${
                        getCharacterCount().percentage > 90 
                          ? 'bg-red-500' 
                          : getCharacterCount().percentage > 70 
                          ? 'bg-yellow-500' 
                          : 'bg-green-500'
                      }`}
                      style={{ width: `${getCharacterCount().percentage}%` }}
                    />
                  </div>
                  <span className={`text-xs ml-2 ${
                    getCharacterCount().percentage > 90 
                      ? 'text-red-300' 
                      : 'text-purple-200/40'
                  }`}>
                    {getCharacterCount().count}/500
                  </span>
                </div>

                {formStatus.errors.message && (
                  <p className="text-red-300 text-sm flex items-center gap-1 mt-1">
                    <AlertCircle className="w-4 h-4" />
                    {formStatus.errors.message}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full px-6 py-3 bg-linear-to-r from-purple-500 to-pink-500 text-white rounded-xl hover:from-purple-600 hover:to-pink-600 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 focus:ring-offset-slate-900 transition-all flex items-center justify-center gap-2 font-medium text-lg group"
              >
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                Send Message
              </button>

              {/* Status Message */}
              {formStatus.submitted && (
                <div className={`p-4 rounded-xl flex items-center gap-3 ${
                  formStatus.success 
                    ? 'bg-green-500/20 border border-green-500/30' 
                    : 'bg-red-500/20 border border-red-500/30'
                }`}>
                  {formStatus.success ? (
                    <CheckCircle className="w-5 h-5 text-green-300 shrink-0" />
                  ) : (
                    <AlertCircle className="w-5 h-5 text-red-300 shrink-0" />
                  )}
                  <p className={`text-sm ${
                    formStatus.success ? 'text-green-200' : 'text-red-200'
                  }`}>
                    {formStatus.message}
                  </p>
                </div>
              )}

              {/* Privacy Note */}
              <p className="text-center text-purple-200/40 text-xs">
                By sending this message, you agree to our{' '}
                <button className="text-purple-300 hover:text-purple-200 underline">
                  Privacy Policy
                </button>
              </p>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 text-center">
          <p className="text-purple-200/40 text-sm">
            © 2026 TaskNova. All rights reserved.
          </p>
        </div>
      </div>

      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}

export default ContactPage;