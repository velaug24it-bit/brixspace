import React, { useState } from 'react';
import { X, MapPin, Building2, Home, DollarSign, Calendar, Users, Ruler, CheckCircle, ArrowLeft, TrendingUp, Layers, Clock, Shield, Download, CalendarDays, MessageCircle, FileText, Phone } from 'lucide-react';

const ProjectDetails = ({ project, onClose }) => {
  if (!project) return null;

  const details = project.details;
  
  // Add state for button loading states
  const [isScheduling, setIsScheduling] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [isBooking, setIsBooking] = useState(false);
  const [isRequesting, setIsRequesting] = useState(false);

  // Handler functions for buttons
  const handleScheduleVisit = () => {
    setIsScheduling(true);
    // Simulate API call delay
    setTimeout(() => {
      const visitDate = new Date();
      visitDate.setDate(visitDate.getDate() + 3);
      const formattedDate = visitDate.toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });
      
      alert(`✅ Site Visit Scheduled!\n\nProject: ${project.title}\nDate: ${formattedDate}\nTime: 10:00 AM - 4:00 PM\n\nOur representative will contact you within 24 hours to confirm the visit.`);
      setIsScheduling(false);
    }, 1500);
  };

  const handleDownloadReport = () => {
    setIsDownloading(true);
    // Create a comprehensive report
    const reportData = `
      ==========================================
      BRIXX SPACE - PROJECT DETAILED REPORT
      ==========================================
      
      PROJECT: ${project.title}
      LOCATION: ${project.location}
      TYPE: ${project.type}
      STATUS: ${project.status}
      
      ------------------------------
      FINANCIAL OVERVIEW
      ------------------------------
      • Total Investment: ${details.totalInvestment}
      • Expected ROI: ${details.expectedROI}
      • Starting Price: ${details.startingPrice}
      • Total Area: ${details.area}
      • Total Units: ${details.units}
      
      ------------------------------
      BUDGET BREAKDOWN
      ------------------------------
      ${details.budgetBreakdown.map(item => `• ${item.item}: ${item.amount} (${item.percentage}%)`).join('\n')}
      
      ------------------------------
      FINANCIAL HIGHLIGHTS
      ------------------------------
      • Total Revenue: ${details.financials.totalRevenue}
      • Profit Margin: ${details.financials.profitMargin}
      • Booking Status: ${details.financials.bookingStatus}
      • Loan Available: ${details.financials.loanAvailable}
      
      ------------------------------
      TIMELINE
      ------------------------------
      • Completion Date: ${details.completionDate}
      • Possession Date: ${details.possessionDate}
      • Construction Period: ${details.financials.constructionPeriod}
      
      ------------------------------
      SPECIFICATIONS
      ------------------------------
      • Architect: ${details.architect}
      • Builder: ${details.builder}
      • Number of Floors: ${details.floors}
      
      ------------------------------
      UNIT SIZES
      ------------------------------
      ${details.unitSizes.map((unit, index) => `${index + 1}. ${unit}`).join('\n')}
      
      ------------------------------
      AMENITIES
      ------------------------------
      ${details.amenities.map((amenity, index) => `• ${amenity}`).join('\n')}
      
      ------------------------------
      CONTACT INFORMATION
      ------------------------------
      Phone: +91 98409 94649
      Email: velr012006@gmail.com
      Address: Palayankottai, Tirunelveli, Tamil Nadu
      
      Report Generated: ${new Date().toLocaleString('en-IN')}
      ==========================================
    `;
    
    // Create and trigger download
    const blob = new Blob([reportData], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `BrixxSpace_${project.title.replace(/\s+/g, '_')}_Report_${new Date().toISOString().slice(0, 10)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    setTimeout(() => {
      setIsDownloading(false);
    }, 1000);
  };

  const handleTalkToAdvisor = () => {
    const phoneNumber = '919840994649';
    const projectInfo = `Project: ${project.title}%0ALocation: ${project.location}%0AType: ${project.type}`;
    const message = `Hello Brixx Space Investment Advisor,%0A%0AI am interested in the following project:%0A${projectInfo}%0A%0APlease contact me for more details.`;
    
    window.open(`https://wa.me/${phoneNumber}?text=${message}`, '_blank');
  };

  const handleRequestProposal = () => {
    setIsRequesting(true);
    
    setTimeout(() => {
      const userEmail = prompt('📧 Please enter your email address to receive the detailed proposal:', '');
      
      if (userEmail) {
        alert(`✅ Proposal Request Submitted!\n\nA detailed proposal for "${project.title}" will be sent to:\n${userEmail}\n\nYou should receive it within 24-48 hours.`);
      } else {
        alert('Proposal request cancelled. Please provide an email address to receive the detailed proposal.');
      }
      
      setIsRequesting(false);
    }, 1000);
  };

  const handleBookNow = () => {
    setIsBooking(true);
    
    setTimeout(() => {
      const userName = prompt('👤 Please enter your full name:', '');
      if (!userName) {
        setIsBooking(false);
        return;
      }
      
      const userPhone = prompt('📱 Please enter your phone number:', '');
      if (!userPhone) {
        setIsBooking(false);
        return;
      }
      
      alert(`✅ Booking Request Received!\n\nThank you ${userName}!\n\nBooking Details:\n• Project: ${project.title}\n• Contact: ${userPhone}\n\nOur booking executive will call you within 2 hours to proceed with the booking process and discuss payment options.`);
      setIsBooking(false);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-75 flex items-center justify-center p-4">
      <div className="bg-white rounded-xl max-w-6xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header - No changes */}
        <div className="sticky top-0 bg-white border-b p-6 rounded-t-xl flex justify-between items-center">
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{project.title}</h2>
            <p className="text-gray-600 flex items-center mt-2">
              <MapPin className="w-4 h-4 mr-2" />
              {project.location}
            </p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Main Content - No changes to existing layout */}
        <div className="p-6">
          {/* Project Image & Quick Stats - No changes */}
          <div className="mb-8">
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-96 object-cover rounded-lg"
            />
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <div className="bg-gray-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-gray-900 mb-1">{details.totalInvestment}</div>
                <div className="text-sm text-gray-600">Total Investment</div>
              </div>
              <div className="bg-green-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-green-700 mb-1">{details.expectedROI}</div>
                <div className="text-sm text-gray-600">Expected ROI</div>
              </div>
              <div className="bg-blue-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-blue-700 mb-1">{details.area}</div>
                <div className="text-sm text-gray-600">Total Area</div>
              </div>
              <div className="bg-yellow-50 p-4 rounded-lg text-center">
                <div className="text-2xl font-bold text-yellow-700 mb-1">{details.units}</div>
                <div className="text-sm text-gray-600">{project.type === 'Commercial' ? 'Commercial Units' : 'Residential Units'}</div>
              </div>
            </div>
          </div>

          {/* Description - No changes */}
          <div className="mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Project Description</h3>
            <p className="text-gray-700">{details.description}</p>
          </div>

          {/* Three Column Layout - No changes */}
          <div className="grid md:grid-cols-3 gap-8">
            {/* Column 1: Building Information - No changes */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Building2 className="w-5 h-5 mr-2 text-yellow-600" />
                  Specifications
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Project Type:</span>
                    <span className="font-semibold">{project.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`font-semibold ${project.status === 'Completed' ? 'text-green-600' : 'text-yellow-600'}`}>
                      {project.status}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Area:</span>
                    <span className="font-semibold">{details.area}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Number of Floors:</span>
                    <span className="font-semibold">{details.floors}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Units:</span>
                    <span className="font-semibold">{details.units}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Architect:</span>
                    <span className="font-semibold">{details.architect}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Builder:</span>
                    <span className="font-semibold">{details.builder}</span>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Unit Sizes & Pricing</h4>
                <div className="space-y-3">
                  {details.unitSizes.map((unit, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-0">
                      <span className="text-gray-700">{unit}</span>
                      <span className="font-semibold text-gray-900">
                        {index === 0 ? `From ${details.startingPrice}` : 'Contact for Price'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Column 2: Expenditure & Budget - No changes */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <DollarSign className="w-5 h-5 mr-2 text-green-600" />
                  Budget Breakdown
                </h4>
                <div className="space-y-4">
                  {details.budgetBreakdown.map((expense, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="text-gray-700">{expense.item}</span>
                        <span className="font-semibold">{expense.amount}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-yellow-600 h-2 rounded-full" 
                          style={{ width: `${expense.percentage}%` }}
                        ></div>
                      </div>
                      <div className="text-right text-sm text-gray-500 mt-1">{expense.percentage}%</div>
                    </div>
                  ))}
                  <div className="mt-4 pt-4 border-t border-gray-300 flex justify-between font-bold text-lg">
                    <span>Total Investment:</span>
                    <span className="text-green-700">{details.totalInvestment}</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-6 rounded-lg border border-green-200">
                <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <TrendingUp className="w-5 h-5 mr-2 text-green-600" />
                  Financial Highlights
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Expected ROI:</span>
                    <span className="font-semibold text-green-700">{details.expectedROI}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Profit Margin:</span>
                    <span className="font-semibold">{details.financials.profitMargin}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Total Revenue:</span>
                    <span className="font-semibold">{details.financials.totalRevenue}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Booking Status:</span>
                    <span className="font-semibold">{details.financials.bookingStatus}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Loan Available:</span>
                    <span className="font-semibold">{details.financials.loanAvailable}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Column 3: Amenities & Timeline - No changes */}
            <div className="space-y-6">
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Amenities</h4>
                <div className="grid grid-cols-2 gap-3">
                  {details.amenities.map((amenity, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{amenity}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
                <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-blue-600" />
                  Timeline
                </h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Completion Date:</span>
                    <span className="font-semibold">{details.completionDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Possession Date:</span>
                    <span className="font-semibold">{details.possessionDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Construction Period:</span>
                    <span className="font-semibold">{details.financials.constructionPeriod}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-700">Registration Charges:</span>
                    <span className="font-semibold">{details.financials.registrationCharges}</span>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
                <h4 className="text-xl font-bold text-gray-900 mb-4">Investment Options</h4>
                <div className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-gray-700">Starting Price:</span>
                    <span className="font-semibold">{details.startingPrice}</span>
                  </div>
                  <div className="text-sm text-gray-600 mt-2">
                    <Shield className="w-4 h-4 inline mr-1 text-green-600" />
                    All investments come with:
                  </div>
                  <ul className="text-sm text-gray-600 space-y-1 ml-5 mt-1 list-disc">
                    <li>Legal & Title Verification</li>
                    <li>Bank Loan Assistance</li>
                    <li>Rental Management Services</li>
                    <li>Property Insurance Options</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action - UPDATED BUTTONS */}
          <div className="mt-8 pt-8 border-t">
            <div className="bg-gradient-to-r from-yellow-600 to-yellow-700 p-8 rounded-xl text-white">
              <h3 className="text-2xl font-bold mb-4">Ready to Invest?</h3>
              <p className="mb-6 text-yellow-100">Limited units available. Book your space today!</p>
              <div className="grid md:grid-cols-3 gap-4">
                <button 
                  onClick={handleScheduleVisit}
                  disabled={isScheduling}
                  className="bg-white hover:bg-gray-100 text-gray-900 py-3 rounded-lg font-semibold transition flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isScheduling ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-900 mr-2"></div>
                      Scheduling...
                    </>
                  ) : (
                    <>
                      <CalendarDays className="w-5 h-5 mr-2" />
                      Schedule Site Visit
                    </>
                  )}
                </button>
                <button 
                  onClick={handleDownloadReport}
                  disabled={isDownloading}
                  className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 py-3 rounded-lg font-semibold transition flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isDownloading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Downloading...
                    </>
                  ) : (
                    <>
                      <Download className="w-5 h-5 mr-2" />
                      Download Full Report
                    </>
                  )}
                </button>
                <button 
                  onClick={handleTalkToAdvisor}
                  className="bg-gray-900 hover:bg-black py-3 rounded-lg font-semibold transition flex items-center justify-center"
                >
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Talk to Investment Advisor
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer - UPDATED BUTTONS */}
        <div className="sticky bottom-0 bg-gray-50 border-t p-6 rounded-b-xl flex flex-col md:flex-row justify-between">
          <button 
            onClick={onClose}
            className="flex items-center text-gray-600 hover:text-gray-900 mb-4 md:mb-0"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Projects
          </button>
          <div className="flex flex-col md:flex-row gap-4 md:gap-0 md:space-x-4">
            <button 
              onClick={handleRequestProposal}
              disabled={isRequesting}
              className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2 rounded-lg font-semibold transition flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isRequesting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Requesting...
                </>
              ) : (
                <>
                  <FileText className="w-4 h-4 mr-2" />
                  Request Detailed Proposal
                </>
              )}
            </button>
            <button 
              onClick={handleBookNow}
              disabled={isBooking}
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded-lg font-semibold transition flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isBooking ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Processing...
                </>
              ) : (
                <>
                  <Phone className="w-4 h-4 mr-2" />
                  Book Now
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetails;