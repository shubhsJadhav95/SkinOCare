import React from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

function AboutPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-900"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Home</span>
          </button>
        </div>
      </nav>

      {/* About content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto space-y-6 text-gray-700 brand-font">
          <p>
            Our platform leverages state-of-the-art machine learning and deep learning techniques to analyze
            images of skin lesions and provide a preliminary classification. By comparing uploaded images to
            a large, expertly labeled dataset of skin conditions, our system can detect patterns indicative of
            potentially cancerous growths, helping users identify risks early.
          </p>

          <p>
            All processing is done securely on our servers, and user privacy is our top priority — images are
            never shared externally without explicit consent. The tool is designed to assist users and medical
            professionals in monitoring skin health, not to replace professional medical advice.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">Why Early Detection Matters</h3>
          <p>
            Skin cancer, when caught early, is highly treatable. Regular monitoring and early screening can
            make a significant difference in outcomes. Our platform empowers users to take proactive steps
            toward skin health by providing quick, reliable, and accessible preliminary assessments.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">Trusted and Accurate</h3>
          <p>
            Our model has been trained on thousands of dermatology images and continuously updated to improve
            accuracy. While the tool provides insights, we always recommend consulting a certified dermatologist
            for confirmation and treatment.
          </p>

          <h3 className="text-xl font-semibold text-gray-900 mt-6">User-Friendly & Accessible</h3>
          <p>
            Simply upload a photo of a mole or lesion, and within seconds, receive an analysis. The platform
            is easy to use, secure, and designed to support informed health decisions.
          </p>
        </div>

        {/* Medical logos row */}
        <div className="brand-logos mt-8">
          <img src="/logo-medical-1.svg" alt="medical logo 1" />
          <img src="/logo-medical-2.svg" alt="medical logo 2" />
          <img src="/logo-medical-3.svg" alt="medical logo 3" />
        </div>

        {/* removed content Back button per request */}
      </div>
    </div>
  );
}

export default AboutPage;
