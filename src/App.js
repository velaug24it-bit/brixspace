import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Phone, Mail, MapPin, ChevronRight, Building2, Home, 
  Briefcase, Star, Quote, Users, Award, Calendar, CheckCircle,
  ArrowUp, User, Clock, DollarSign, Shield
} from 'lucide-react';
import ProjectDetails from './ProjectDetails'; 

// EMI Calculator Component with Eligibility Checker
function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState(5000000);
  const [interestRate, setInterestRate] = useState(7.5);
  const [loanTenure, setLoanTenure] = useState(20);
  const [emi, setEmi] = useState(0);
  const [totalInterest, setTotalInterest] = useState(0);
  const [totalPayment, setTotalPayment] = useState(0);
  // Add state for eligibility modal
  const [showEligibilityModal, setShowEligibilityModal] = useState(false);
  const [eligibilityData, setEligibilityData] = useState({
    income: '',
    category: 'General',
    firstTimeBuyer: false,
    cityTier: 'Tier 1',
  });
  const [eligibilityResult, setEligibilityResult] = useState(null);

  useEffect(() => {
    calculateEMI();
  }, [loanAmount, interestRate, loanTenure]);

  const calculateEMI = () => {
    const monthlyInterest = (interestRate / 100) / 12;
    const numberOfMonths = loanTenure * 12;
    
    if (monthlyInterest > 0) {
      const emiValue = loanAmount * monthlyInterest * 
                      Math.pow(1 + monthlyInterest, numberOfMonths) / 
                      (Math.pow(1 + monthlyInterest, numberOfMonths) - 1);
      
      const totalPaymentValue = emiValue * numberOfMonths;
      const totalInterestValue = totalPaymentValue - loanAmount;
      
      setEmi(Math.round(emiValue));
      setTotalInterest(Math.round(totalInterestValue));
      setTotalPayment(Math.round(totalPaymentValue));
    } else {
      const emiValue = loanAmount / numberOfMonths;
      setEmi(Math.round(emiValue));
      setTotalInterest(0);
      setTotalPayment(loanAmount);
    }
  };

  const formatCurrency = (amount) => {
    if (amount >= 10000000) {
      return '₹' + (amount / 10000000).toFixed(2) + ' Cr';
    } else if (amount >= 100000) {
      return '₹' + (amount / 100000).toFixed(1) + ' L';
    } else {
      return '₹' + amount.toLocaleString();
    }
  };

  const checkEligibility = () => {
    // Basic eligibility calculation
    const income = parseInt(eligibilityData.income) || 0;
    const isEligible = income > 300000; // Minimum income requirement
    
    let subsidyAmount = 0;
    let subsidyDetails = [];
    
    if (isEligible) {
      if (eligibilityData.category === 'EWS' || eligibilityData.category === 'LIG') {
        subsidyAmount = 267000; // ₹2.67 lakh
        subsidyDetails.push(`You are eligible for maximum subsidy of ₹${subsidyAmount.toLocaleString()}`);
        subsidyDetails.push('Interest subsidy: 6.5%');
      } else if (eligibilityData.firstTimeBuyer) {
        subsidyAmount = 150000; // ₹1.5 lakh
        subsidyDetails.push(`You are eligible for subsidy of ₹${subsidyAmount.toLocaleString()}`);
        subsidyDetails.push('First-time buyer benefit applicable');
      } else {
        subsidyAmount = 50000; // Basic subsidy
        subsidyDetails.push(`You are eligible for basic subsidy of ₹${subsidyAmount.toLocaleString()}`);
      }
      
      // Tax benefits
      subsidyDetails.push('Tax deduction under Section 80C: ₹1.5 lakh');
      subsidyDetails.push('Tax deduction under Section 24: ₹2 lakh (interest)');
    }
    
    setEligibilityResult({
      isEligible,
      subsidyAmount,
      details: subsidyDetails,
      message: isEligible 
        ? 'Congratulations! You are eligible for government subsidy schemes.' 
        : 'To be eligible, minimum annual income should be ₹3,00,000 or more.'
    });
  };

  const handleSubmitEligibility = (e) => {
    e.preventDefault();
    checkEligibility();
  };

  return (
    <div className="bg-gray-50 rounded-xl p-8 mb-12">
      <h3 className="text-3xl font-bold text-gray-900 mb-6 text-center">EMI Calculator</h3>
      <div className="grid md:grid-cols-2 gap-8">
        <div>
          <div className="space-y-6">
            {/* Loan Amount Slider */}
            <div>
              <label className="block text-gray-700 mb-2">
                Loan Amount: <span className="font-semibold">{formatCurrency(loanAmount)}</span>
              </label>
              <input 
                type="range" 
                min="1000000" 
                max="50000000" 
                step="500000" 
                value={loanAmount}
                onChange={(e) => setLoanAmount(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-yellow-600"
              />
              <div className="flex justify-between mt-2 text-sm text-gray-600">
                <span>₹10 L</span>
                <span>₹2.5 Cr</span>
                <span>₹5 Cr</span>
              </div>
            </div>
            
            {/* Interest Rate Slider */}
            <div>
              <label className="block text-gray-700 mb-2">
                Interest Rate: <span className="font-semibold">{interestRate}%</span>
              </label>
              <input 
                type="range" 
                min="5" 
                max="15" 
                step="0.1" 
                value={interestRate}
                onChange={(e) => setInterestRate(parseFloat(e.target.value))}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-yellow-600"
              />
              <div className="flex justify-between mt-2 text-sm text-gray-600">
                <span>5%</span>
                <span>10%</span>
                <span>15%</span>
              </div>
            </div>
            
            {/* Loan Tenure Slider */}
            <div>
              <label className="block text-gray-700 mb-2">
                Loan Tenure: <span className="font-semibold">{loanTenure} Years</span>
              </label>
              <input 
                type="range" 
                min="5" 
                max="30" 
                step="1" 
                value={loanTenure}
                onChange={(e) => setLoanTenure(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-yellow-600"
              />
              <div className="flex justify-between mt-2 text-sm text-gray-600">
                <span>5 Years</span>
                <span>17.5 Years</span>
                <span>30 Years</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white p-8 rounded-lg shadow">
          <h4 className="text-xl font-bold text-gray-900 mb-6 text-center">Your EMI Breakdown</h4>
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-gray-600">Monthly EMI</span>
              <span className="text-2xl font-bold text-green-700">
                ₹{emi.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Interest Payable</span>
              <span className="font-semibold">
                ₹{totalInterest.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Payment</span>
              <span className="font-semibold">
                ₹{totalPayment.toLocaleString()}
              </span>
            </div>
            <div className="pt-4">
              <p className="text-sm text-gray-500 mb-3">Required Documents for Loan:</p>
              <ul className="text-sm text-gray-600 space-y-1">
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>PAN Card & Aadhar Card</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Last 3 months salary slips</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Form 16/ITR for last 2 years</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Bank statements (6 months)</span>
                </li>
                <li className="flex items-start">
                  <span className="mr-2">•</span>
                  <span>Property documents</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Government Schemes */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-xl p-8 mt-8">
        <h3 className="text-3xl font-bold mb-6 text-center">Government Subsidy Schemes</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-bold mb-4">Pradhan Mantri Awas Yojana (PMAY)</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-300 mr-2 mt-0.5 flex-shrink-0" />
                <span>Subsidy up to ₹2.67 lakh on home loans</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-300 mr-2 mt-0.5 flex-shrink-0" />
                <span>Interest subsidy of 6.5% for EWS/LIG categories</span>
              </li>
              <li className="flex items-start">
                <CheckCircle className="w-5 h-5 text-green-300 mr-2 mt-0.5 flex-shrink-0" />
                <span>Available for first-time home buyers</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-xl font-bold mb-4">Tax Benefits</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <Shield className="w-5 h-5 text-yellow-300 mr-2 mt-0.5 flex-shrink-0" />
                <span>₹1.5 lakh deduction under Section 80C</span>
              </li>
              <li className="flex items-start">
                <Shield className="w-5 h-5 text-yellow-300 mr-2 mt-0.5 flex-shrink-0" />
                <span>₹2 lakh interest deduction under Section 24</span>
              </li>
              <li className="flex items-start">
                <Shield className="w-5 h-5 text-yellow-300 mr-2 mt-0.5 flex-shrink-0" />
                <span>Additional benefits for first-time buyers</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="text-center mt-8">
          <button 
            onClick={() => setShowEligibilityModal(true)}
            className="bg-white hover:bg-gray-100 text-blue-700 px-8 py-3 rounded-lg font-semibold transition"
          >
            Check Eligibility for Subsidy
          </button>
        </div>
      </div>

      {/* Eligibility Checker Modal */}
      {showEligibilityModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black bg-opacity-75 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b p-6 rounded-t-xl flex justify-between items-center">
              <h3 className="text-2xl font-bold text-gray-900">Check Subsidy Eligibility</h3>
              <button 
                onClick={() => {
                  setShowEligibilityModal(false);
                  setEligibilityResult(null);
                }}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X className="w-6 h-6 text-gray-600" />
              </button>
            </div>
            
            <div className="p-6">
              {!eligibilityResult ? (
                <form onSubmit={handleSubmitEligibility} className="space-y-6">
                  <div>
                    <label className="block text-gray-700 mb-2">Annual Income (₹)</label>
                    <input 
                      type="number" 
                      value={eligibilityData.income}
                      onChange={(e) => setEligibilityData({...eligibilityData, income: e.target.value})}
                      placeholder="Enter your annual income"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2">Category</label>
                    <select 
                      value={eligibilityData.category}
                      onChange={(e) => setEligibilityData({...eligibilityData, category: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    >
                      <option value="General">General</option>
                      <option value="EWS">Economically Weaker Section (EWS)</option>
                      <option value="LIG">Low Income Group (LIG)</option>
                      <option value="MIG">Middle Income Group (MIG)</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-gray-700 mb-2">City Tier</label>
                    <select 
                      value={eligibilityData.cityTier}
                      onChange={(e) => setEligibilityData({...eligibilityData, cityTier: e.target.value})}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg"
                    >
                      <option value="Tier 1">Tier 1 (Metro)</option>
                      <option value="Tier 2">Tier 2</option>
                      <option value="Tier 3">Tier 3</option>
                    </select>
                  </div>
                  
                  <div className="flex items-center">
                    <input 
                      type="checkbox" 
                      id="firstTimeBuyer"
                      checked={eligibilityData.firstTimeBuyer}
                      onChange={(e) => setEligibilityData({...eligibilityData, firstTimeBuyer: e.target.checked})}
                      className="w-4 h-4 text-yellow-600 rounded"
                    />
                    <label htmlFor="firstTimeBuyer" className="ml-2 text-gray-700">
                      First-time home buyer
                    </label>
                  </div>
                  
                  <div className="pt-4">
                    <button 
                      type="submit"
                      className="w-full bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-lg font-semibold transition"
                    >
                      Check Eligibility
                    </button>
                  </div>
                </form>
              ) : (
                <div className={`p-6 rounded-lg ${eligibilityResult.isEligible ? 'bg-green-50' : 'bg-red-50'}`}>
                  <div className="text-center mb-6">
                    {eligibilityResult.isEligible ? (
                      <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    ) : (
                      <Shield className="w-16 h-16 text-red-500 mx-auto mb-4" />
                    )}
                    <h4 className="text-2xl font-bold mb-2">
                      {eligibilityResult.isEligible ? 'Eligible!' : 'Not Eligible'}
                    </h4>
                    <p className="text-gray-700">{eligibilityResult.message}</p>
                  </div>
                  
                  {eligibilityResult.isEligible && (
                    <div className="space-y-4">
                      <div className="bg-white p-4 rounded-lg">
                        <div className="text-3xl font-bold text-green-700 text-center mb-2">
                          ₹{eligibilityResult.subsidyAmount.toLocaleString()}
                        </div>
                        <div className="text-center text-gray-600">Estimated Subsidy Amount</div>
                      </div>
                      
                      <div className="space-y-2">
                        <h5 className="font-semibold text-gray-900">Benefits Available:</h5>
                        <ul className="space-y-2">
                          {eligibilityResult.details.map((detail, index) => (
                            <li key={index} className="flex items-start">
                              <CheckCircle className="w-5 h-5 text-green-500 mr-2 mt-0.5 flex-shrink-0" />
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                  
                  <div className="mt-8 text-center">
                    <button 
                      onClick={() => {
                        setEligibilityResult(null);
                        setEligibilityData({
                          income: '',
                          category: 'General',
                          firstTimeBuyer: false,
                          cityTier: 'Tier 1',
                        });
                      }}
                      className="bg-gray-800 hover:bg-gray-900 text-white px-6 py-2 rounded-lg font-semibold mr-4"
                    >
                      Check Again
                    </button>
                    <button 
                      onClick={() => setShowEligibilityModal(false)}
                      className="bg-yellow-600 hover:bg-yellow-700 text-white px-6 py-2 rounded-lg font-semibold"
                    >
                      Close
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function BrixxSpaceWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // Add this state to manage selected project
  const [selectedProject, setSelectedProject] = useState(null);
 const [selectedImage, setSelectedImage] = useState(null);
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);


  const projects = [
  {
    title: "Premium Residential Complex",
    location: "Sector 14, Gurugram",
    type: "Residential",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    details: {
      description: "A luxurious residential complex offering premium 3-4 BHK apartments with world-class amenities and modern architecture.",
      totalInvestment: "₹50.0 Crores",
      expectedROI: "20% p.a.",
      area: "50,000 sq.ft.",
      floors: 15,
      units: 120,
      unitSizes: ["3 BHK: 1800 sq.ft.", "4 BHK: 2400 sq.ft.", "Penthouse: 3500 sq.ft."],
      startingPrice: "₹85 Lakhs",
      amenities: ["Swimming Pool", "Gym", "24/7 Security", "Underground Parking", "Club House", "Children's Play Area", "Jogging Track", "Power Backup", "Landscaped Garden", "Party Hall"],
      completionDate: "Dec 2023",
      possessionDate: "Immediate",
      architect: "Design Innovations Pvt. Ltd.",
      builder: "Brixx Space Construction",
      budgetBreakdown: [
        { item: "Land Acquisition", amount: "₹12.5 Cr", percentage: 25 },
        { item: "Construction", amount: "₹25.0 Cr", percentage: 50 },
        { item: "Interior Finishing", amount: "₹7.5 Cr", percentage: 15 },
        { item: "Amenities", amount: "₹3.0 Cr", percentage: 6 },
        { item: "Miscellaneous", amount: "₹2.0 Cr", percentage: 4 }
      ],
      financials: {
        totalRevenue: "₹75.0 Cr",
        profitMargin: "33%",
        constructionPeriod: "24 months",
        bookingStatus: "95% Sold",
        loanAvailable: "Yes (80% from HDFC, SBI)",
        registrationCharges: "6% of property value"
      }
    }
  },
  {
    title: "Corporate Business Park",
    location: "Cyber City, Gurugram",
    type: "Commercial",
    status: "Ongoing",
    image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    details: {
      description: "State-of-the-art business park with smart office spaces, conference facilities, and premium amenities for corporate excellence.",
      totalInvestment: "₹120.0 Crores",
      expectedROI: "18-22% p.a.",
      area: "2,00,000 sq.ft.",
      floors: 25,
      units: 45,
      unitSizes: ["Small Office: 1000-2000 sq.ft.", "Medium Office: 2000-5000 sq.ft.", "Full Floor: 8000 sq.ft.", "Custom Built: 10,000+ sq.ft."],
      startingPrice: "₹1.2 Crores",
      amenities: ["High-Speed Internet", "Conference Rooms", "Cafeteria", "Basement Parking", "24/7 Power Backup", "Security & Surveillance", "Banking Facilities", "Food Court", "Fitness Center", "Visitor Lounge"],
      completionDate: "Jun 2024",
      possessionDate: "Q3 2024",
      architect: "Urban Design Associates",
      builder: "Brixx Space Infrastructure",
      budgetBreakdown: [
        { item: "Land & Development", amount: "₹48.0 Cr", percentage: 40 },
        { item: "Structure & Core", amount: "₹42.0 Cr", percentage: 35 },
        { item: "MEP & Services", amount: "₹18.0 Cr", percentage: 15 },
        { item: "Interior & Fit-out", amount: "₹7.2 Cr", percentage: 6 },
        { item: "Project Management", amount: "₹4.8 Cr", percentage: 4 }
      ],
      financials: {
        totalRevenue: "₹180.0 Cr",
        profitMargin: "33.3%",
        constructionPeriod: "30 months",
        bookingStatus: "70% Pre-leased",
        loanAvailable: "Yes (Commercial loans available)",
        registrationCharges: "5% of property value"
      }
    }
  },
  {
    title: "Luxury Villas",
    location: "Golf Course Road",
    type: "Residential",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
    details: {
      description: "Exclusive gated community of luxury villas with private gardens, premium finishes, and bespoke living experience.",
      totalInvestment: "₹80.0 Crores",
      expectedROI: "25% p.a.",
      area: "75,000 sq.ft.",
      floors: 3,
      units: 25,
      unitSizes: ["4 BHK Villa: 3500 sq.ft.", "5 BHK Villa: 4500 sq.ft.", "6 BHK Mansion: 6500 sq.ft."],
      startingPrice: "₹3.5 Crores",
      amenities: ["Private Garden", "Swimming Pool (Private)", "Home Automation", "3 Car Parking", "Modular Kitchen", "Home Theater", "Wine Cellar", "Servant Quarters", "Security System", "Landscaped Lawns"],
      completionDate: "Mar 2023",
      possessionDate: "Immediate",
      architect: "Luxury Living Designs",
      builder: "Brixx Space Luxury Homes",
      budgetBreakdown: [
        { item: "Land Cost", amount: "₹2.0 Cr", percentage: 40 },
        { item: "Construction", amount: "₹4.5 Cr", percentage: 35 },
        { item: "Premium Finishes", amount: "₹1.0 Cr", percentage: 15 },
        { item: "Landscaping & Amenities", amount: "₹1.0 Cr", percentage: 6 },
        { item: "Design & Architecture", amount: "₹1.5 Cr", percentage: 4 }
      ],
      financials: {
        totalRevenue: "₹10.0 Cr",
        profitMargin: "36%",
        constructionPeriod: "28 months",
        bookingStatus: "100% Sold",
        loanAvailable: "Yes (75% from leading banks)",
        registrationCharges: "7% of property value"
      }
    }
  },
  {
    title: "Retail Shopping Mall",
    location: "MG Road, Gurugram",
    type: "Commercial",
    status: "Completed",
    image: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&h=600&fit=crop",
    details: {
      description: "Modern retail destination with premium shopping experience, multiplex, food court, and entertainment facilities.",
      totalInvestment: "₹150.0 Crores",
      expectedROI: "15-18% p.a.",
      area: "3,00,000 sq.ft.",
      floors: 7,
      units: "200+ Stores",
      unitSizes: ["Retail Shops: 500-2000 sq.ft.", "Anchor Stores: 5000-10000 sq.ft.", "Food Court: 15000 sq.ft.", "Multiplex: 25000 sq.ft."],
      startingPrice: "₹50 Lakhs",
      amenities: ["Multiplex (6 Screens)", "Food Court", "Underground Parking (500+ cars)", "Kids Play Zone", "Brand Showrooms", "ATMs & Banking", "Valet Parking", "Wi-Fi Connectivity", "Security System", "Events Area"],
      completionDate: "Sep 2022",
      possessionDate: "Immediate",
      architect: "Retail Space Designers",
      builder: "Brixx Space Retail",
      budgetBreakdown: [
        { item: "Land & Development", amount: "₹67.5 Cr", percentage: 45 },
        { item: "Construction", amount: "₹52.5 Cr", percentage: 35 },
        { item: "Mall Fit-out", amount: "₹18.0 Cr", percentage: 12 },
        { item: "Parking & Services", amount: "₹9.0 Cr", percentage: 6 },
        { item: "Marketing & Launch", amount: "₹3.0 Cr", percentage: 2 }
      ],
      financials: {
        totalRevenue: "₹225.0 Cr",
        profitMargin: "33.3%",
        constructionPeriod: "36 months",
        bookingStatus: "98% Leased",
        loanAvailable: "Yes (Commercial retail loans)",
        registrationCharges: "5.5% of property value"
      }
    }
  }
];
const galleryImages = [
  {
    url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    title: "Residential Complex Construction",
    description: "Premium residential complex under construction"
  },
  {
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
    title: "Corporate Business Park",
    description: "Modern business park architecture"
  },
  {
    url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
    title: "Luxury Villa Interior",
    description: "Elegant interior design of luxury villas"
  },
  {
    url: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&h=600&fit=crop",
    title: "Retail Mall Design",
    description: "Modern retail space architecture"
  },
  {
    url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
    title: "Construction Site",
    description: "Active construction site with progress"
  },
   {
    url: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800&h=600&fit=crop",
    title: "Crane Construction Site",
    description: "Large construction site with cranes and equipment"
  },
 {
  url: "https://pixabay.com/images/download/x-2851317_1920.jpg/const",
  title: "Building Foundation Work",
  description: "Foundation and structural work in progress"
},
  {
    url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
    title: "Residential Development",
    description: "New residential development project"
  }
];

  const services = [
    {
      icon: <Building2 className="w-12 h-12" />,
      title: "Commercial Spaces",
      description: "Premium office spaces and business parks designed for modern enterprises"
    },
    {
      icon: <Home className="w-12 h-12" />,
      title: "Residential Projects",
      description: "Luxurious apartments and villas crafted for comfortable living"
    },
    {
      icon: <Briefcase className="w-12 h-12" />,
      title: "Investment Opportunities",
      description: "Strategic real estate investments with excellent returns"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
  {/* Header */}
<header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg py-3' : 'bg-transparent py-5'}`}>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex justify-between items-center">
      {/* Logo and Company Name - CHANGES COLOR WHEN SCROLLED */}
      <a href="#home" className="flex items-center space-x-3 hover:opacity-90 transition duration-300">
        {/* Logo Image */}
        <div className="relative">
          <img 
            src="/images/logo.png" 
            alt="Brixx Space Logo" 
            className="h-14 w-auto object-contain rounded-lg bg-white p-1 shadow-sm"
            onError={(e) => {
              // Fallback if image doesn't load
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = `
                <div class="h-14 w-14 ${scrolled ? 'bg-yellow-600' : 'bg-yellow-500'} rounded-lg flex items-center justify-center">
                  <span class="text-white font-bold text-lg">BS</span>
                </div>
              `;
            }}
          />
        </div>
        
        {/* Company Name - CHANGES COLOR WHEN SCROLLED */}
        <div className="flex flex-col">
          <span className={`text-2xl font-bold ${scrolled ? 'text-gray-800' : 'text-white'} leading-tight`}>BRIXX</span>
          <span className={`text-2xl font-bold ${scrolled ? 'text-yellow-600' : 'text-yellow-400'} leading-tight`}>SPACE</span>
          <span className={`text-xs ${scrolled ? 'text-gray-600' : 'text-gray-300'} mt-1`}>Premium Real Estate</span>
        </div>
      </a>
      
      {/* Desktop Navigation - CHANGES COLOR WHEN SCROLLED */}
      <nav className="hidden md:flex items-center space-x-4">
        <a href="#home" className={`font-medium transition duration-300 px-4 py-2 rounded-lg hover:bg-opacity-10 ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-white hover:bg-opacity-10'}`}>
          Home
        </a>
        <a href="#about" className={`font-medium transition duration-300 px-4 py-2 rounded-lg hover:bg-opacity-10 ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-white hover:bg-opacity-10'}`}>
          About
        </a>
        <a href="#services" className={`font-medium transition duration-300 px-4 py-2 rounded-lg hover:bg-opacity-10 ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-white hover:bg-opacity-10'}`}>
          Services
        </a>
        <a href="#projects" className={`font-medium transition duration-300 px-4 py-2 rounded-lg hover:bg-opacity-10 ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-white hover:bg-opacity-10'}`}>
          Projects
        </a>
        <a href="#team" className={`font-medium transition duration-300 px-4 py-2 rounded-lg hover:bg-opacity-10 ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-white hover:bg-opacity-10'}`}>
          Team
        </a>
       <a href="#financial-assistance" className={`font-medium transition duration-300 px-4 py-2 rounded-lg hover:bg-opacity-10 ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-white hover:bg-opacity-10'}`}>
  Financial Help
</a>
        <a href="#contact" className={`font-medium transition duration-300 px-4 py-2 rounded-lg hover:bg-opacity-10 ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-white hover:bg-opacity-10'}`}>
          Contact
        </a>
      </nav>

      {/* Mobile Menu Button - CHANGES COLOR WHEN SCROLLED */}
      <button 
        onClick={() => setIsMenuOpen(!isMenuOpen)} 
        className={`md:hidden p-2 rounded-lg transition ${scrolled ? 'hover:bg-gray-100' : 'hover:bg-gray-800'}`}
      >
        {isMenuOpen ? 
          <X className={`w-7 h-7 ${scrolled ? 'text-gray-700' : 'text-white'}`} /> : 
          <Menu className={`w-7 h-7 ${scrolled ? 'text-gray-700' : 'text-white'}`} />
        }
      </button>
    </div>
  </div>

  {/* Mobile Menu - CHANGES COLOR WHEN SCROLLED */}
  {isMenuOpen && (
    <div className={`md:hidden ${scrolled ? 'bg-white shadow-lg' : 'bg-gray-900 bg-opacity-95 backdrop-blur-sm'} border-t ${scrolled ? 'border-gray-200' : 'border-gray-800'}`}>
      <nav className="flex flex-col space-y-1 px-4 py-4">
        <a href="#home" 
           className={`py-3 px-4 rounded-lg transition ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-gray-800'}`}
           onClick={() => setIsMenuOpen(false)}>
          Home
        </a>
        <a href="#about" 
           className={`py-3 px-4 rounded-lg transition ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-gray-800'}`}
           onClick={() => setIsMenuOpen(false)}>
          About
        </a>
        <a href="#services" 
           className={`py-3 px-4 rounded-lg transition ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-gray-800'}`}
           onClick={() => setIsMenuOpen(false)}>
          Services
        </a>
        <a href="#projects" 
           className={`py-3 px-4 rounded-lg transition ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-gray-800'}`}
           onClick={() => setIsMenuOpen(false)}>
          Projects
        </a>
        <a href="#team" 
           className={`py-3 px-4 rounded-lg transition ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-gray-800'}`}
           onClick={() => setIsMenuOpen(false)}>
          Team
        </a>
<a href="#financial-assistance" 
   className={`py-3 px-4 rounded-lg transition ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-gray-800'}`}
   onClick={() => setIsMenuOpen(false)}>
  Financial Help
</a>
        <a href="#contact" 
           className={`py-3 px-4 rounded-lg transition ${scrolled ? 'text-gray-700 hover:text-yellow-600 hover:bg-yellow-50' : 'text-white hover:text-yellow-400 hover:bg-gray-800'}`}
           onClick={() => setIsMenuOpen(false)}>
          Contact
        </a>
      </nav>
    </div>
  )}
</header>

     {/* Hero Section */}
<section id="home" className="relative pt-20 md:pt-0 h-screen flex items-center justify-center">
  {/* Background Image with Overlay */}
  <div className="absolute inset-0">
    <img 
      src="https://images.unsplash.com/photo-1487956382158-bb926046304a?w=1920&h=1080&fit=crop" 
      alt="Modern Building" 
      className="w-full h-full object-cover"
    />
    <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900 to-gray-800 opacity-80"></div>
    <div className="absolute inset-0 bg-gradient-to-t from-yellow-600 to-transparent opacity-10"></div>
  </div>
  
  {/* Content */}
  <div className="relative z-10 text-center text-white px-4 max-w-4xl">
    <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
      Building Dreams Into <span className="text-yellow-500">Reality</span>
    </h1>
    <p className="text-xl md:text-2xl mb-8 text-gray-200">
      Premium Real Estate Development & Infrastructure Solutions
    </p>
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <a 
        href="#projects" 
        className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-4 rounded-lg font-semibold transition duration-300 flex items-center justify-center shadow-lg hover:shadow-xl"
      >
        Explore Projects <ChevronRight className="ml-2" />
      </a>
      <a 
        href="#contact" 
        className="bg-transparent border-2 border-white hover:bg-white hover:text-gray-900 text-white px-8 py-4 rounded-lg font-semibold transition duration-300"
      >
        Get In Touch
      </a>
    </div>
  </div>
</section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">About Brixx Space</h2>
              <p className="text-gray-600 mb-4">
                Brixx Space is a leading real estate development company committed to creating exceptional living and working spaces.
              </p>
              <p className="text-gray-600 mb-6">
                Our mission is to transform landscapes into thriving communities where people can live, work, and prosper.
              </p>
              <div className="grid grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">15+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">50+</div>
                  <div className="text-gray-600">Projects</div>
                </div>
                <div className="text-center">
                  <div className="text-4xl font-bold text-yellow-600 mb-2">100%</div>
                  <div className="text-gray-600">Satisfaction</div>
                </div>
              </div>
            </div>
            <div>
              <img src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop" alt="About Us" className="rounded-lg shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* STATS COUNTER - NEW FEATURE */}
      <div className="bg-yellow-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-yellow-100">Happy Clients</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-yellow-100">Projects Completed</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">15+</div>
              <div className="text-yellow-100">Years Experience</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25+</div>
              <div className="text-yellow-100">Awards Won</div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Services</h2>
            <p className="text-gray-600">Comprehensive real estate solutions tailored to your needs</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-lg hover:shadow-xl transition">
                <div className="text-yellow-600 mb-4">{service.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* Projects Section */}
<section id="projects" className="py-20 bg-gray-50">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="text-center mb-16">
      <h2 className="text-4xl font-bold text-gray-900 mb-4">Featured Projects</h2>
      <p className="text-gray-600">Click on any project to view detailed information</p>
    </div>
    <div className="grid md:grid-cols-2 gap-8">
      {projects.map((project, index) => (
        <div 
          key={index} 
          className="bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition transform hover:-translate-y-1 cursor-pointer group"
          onClick={() => setSelectedProject(project)}
        >
          <div className="relative overflow-hidden">
            <img src={project.image} alt={project.title} className="w-full h-64 object-cover group-hover:scale-105 transition duration-300" />
            <div className="absolute top-4 right-4">
              <span className={`px-4 py-1 rounded-full text-sm font-semibold ${project.status === 'Completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                {project.status}
              </span>
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
              <h3 className="text-xl font-bold text-white">{project.title}</h3>
            </div>
          </div>
          <div className="p-6">
            <p className="text-gray-600 mb-2 flex items-center">
              <MapPin className="w-4 h-4 mr-2" />
              {project.location}
            </p>
            <div className="flex justify-between items-center">
              <span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm">
                {project.type}
              </span>
              {/* FIXED: Add onClick handler to View Details button */}
              <button 
                onClick={(e) => {
                  e.stopPropagation(); // Prevent triggering the parent div's click
                  setSelectedProject(project);
                }}
                className="text-yellow-600 hover:text-yellow-700 font-semibold text-sm flex items-center"
              >
                View Details <ChevronRight className="w-4 h-4 ml-1" />
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
    
    {/* Call to Action */}
    <div className="text-center mt-12">
      <p className="text-gray-600 mb-4">Want to see more investment details?</p>
      <button 
        onClick={() => setSelectedProject(projects[0])}
        className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-lg font-semibold transition"
      >
        View All Financial Reports
      </button>
    </div>
    {selectedProject && (
  <ProjectDetails 
    project={selectedProject} 
    onClose={() => setSelectedProject(null)} 
  />
)}
  </div>
</section>

          {/* GALLERY SECTION - WITH LIGHTBOX */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Project Gallery</h2>
            <p className="text-gray-600">Click on any image to view it larger</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
                title: "Residential Complex Construction",
                description: "Premium residential complex under construction"
              },
              {
                url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop",
                title: "Corporate Business Park",
                description: "Modern business park architecture"
              },
              {
                url: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
                title: "Luxury Villa Interior",
                description: "Elegant interior design of luxury villas"
              },
              {
                url: "https://images.unsplash.com/photo-1555636222-cae831e670b3?w=800&h=600&fit=crop",
                title: "Retail Mall Design",
                description: "Modern retail space architecture"
              },
              {
                url: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
                title: "Construction Site",
                description: "Active construction site with progress"
              },
              {
                url: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fGNvbnN0cnVjdGlvbnxlbnwwfHwwfHx8MA%3D%3D",
                title: "Modern Architecture",
                description: "Contemporary building design"
              },
              {
                url: "https://images.unsplash.com/photo-1487956382158-bb926046304a?w=800&h=600&fit=crop",
                title: "Skyline View",
                description: "City skyline with modern buildings"
              },
              {
                url: "https://images.unsplash.com/photo-1513584684374-8bab748fbf90?w=800&h=600&fit=crop",
                title: "Residential Development",
                description: "New residential development project"
              }
            ].map((image, index) => (
              <div 
                key={index}
                className="relative overflow-hidden rounded-lg group cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <img 
                  src={image.url} 
                  alt={image.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <div className="text-white text-center p-4">
                    <p className="font-semibold">{image.title}</p>
                  </div>
                </div>
                <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                  {index + 1}/8
                </div>
              </div>
            ))}
          </div>
          
          {/* View More Button */}
          <div className="text-center mt-8">
            <button 
              onClick={() => setSelectedImage({
                url: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
                title: "Project Gallery",
                description: "View all project images"
              })}
              className="bg-gray-900 hover:bg-black text-white px-8 py-3 rounded-lg font-semibold transition inline-flex items-center"
            >
              View All Project Photos
              <ChevronRight className="w-4 h-4 ml-2" />
            </button>
          </div>
                {/* Image Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[60] bg-black bg-opacity-90 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-6xl w-full max-h-[90vh]">
            {/* Close Button */}
            <button 
              className="absolute -top-12 right-0 text-white hover:text-yellow-400 transition z-10"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            
            {/* Navigation Buttons */}
            <button 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition z-10"
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = galleryImages.findIndex(img => img.url === selectedImage.url);
                const prevIndex = currentIndex > 0 ? currentIndex - 1 : galleryImages.length - 1;
                setSelectedImage(galleryImages[prevIndex]);
              }}
            >
              <ChevronRight className="w-6 h-6 rotate-180" />
            </button>
            
            <button 
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition z-10"
              onClick={(e) => {
                e.stopPropagation();
                const currentIndex = galleryImages.findIndex(img => img.url === selectedImage.url);
                const nextIndex = currentIndex < galleryImages.length - 1 ? currentIndex + 1 : 0;
                setSelectedImage(galleryImages[nextIndex]);
              }}
            >
              <ChevronRight className="w-6 h-6" />
            </button>
            
            {/* Main Image */}
            <div className="bg-white rounded-lg overflow-hidden">
              <img 
                src={selectedImage.url} 
                alt={selectedImage.title}
                className="w-full h-auto max-h-[70vh] object-contain"
              />
              
              {/* Image Info */}
              <div className="bg-white p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedImage.title}</h3>
                <p className="text-gray-600 mb-4">{selectedImage.description}</p>
                
                {/* Image Counter */}
                <div className="flex items-center justify-between">
                  <div className="text-gray-500">
                    {galleryImages.findIndex(img => img.url === selectedImage.url) + 1} of {galleryImages.length}
                  </div>
                  <div className="flex space-x-4">
                    <button 
                      className="text-gray-600 hover:text-yellow-600 transition flex items-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        const link = document.createElement('a');
                        link.href = selectedImage.url;
                        link.download = `brixx-space-${selectedImage.title.toLowerCase().replace(/\s+/g, '-')}.jpg`;
                        link.click();
                      }}
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Download
                    </button>
                    <button 
                      className="text-gray-600 hover:text-yellow-600 transition flex items-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Share functionality
                        if (navigator.share) {
                          navigator.share({
                            title: selectedImage.title,
                            text: selectedImage.description,
                            url: selectedImage.url,
                          });
                        } else {
                          navigator.clipboard.writeText(selectedImage.url);
                          alert('Image link copied to clipboard!');
                        }
                      }}
                    >
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                      </svg>
                      Share
                    </button>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Thumbnail Navigation */}
            <div className="flex overflow-x-auto space-x-2 mt-4 pb-2">
              {galleryImages.map((image, index) => (
                <div 
                  key={index}
                  className={`flex-shrink-0 w-20 h-20 rounded overflow-hidden cursor-pointer border-2 ${
                    selectedImage.url === image.url ? 'border-yellow-500' : 'border-transparent'
                  }`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedImage(image);
                  }}
                >
                  <img 
                    src={image.url} 
                    alt={`Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
        </div>
      </section>

      {/* TEAM SECTION - NEW FEATURE */}
      <section id="team" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Leadership Team</h2>
            <p className="text-gray-600">Meet the experts behind Brixx Space</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Rahul Mehta",
                role: "CEO & Founder",
                image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&h=400&fit=crop"
              },
              {
                name: "Anjali Sharma",
                role: "Head of Design",
                image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop"
              },
              {
                name: "Vikram Singh",
                role: "Project Director",
                image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop"
              }
            ].map((member, index) => (
              <div key={index} className="text-center">
                <img 
                  src={member.image} 
                  alt={member.name}
                  className="w-48 h-48 rounded-full mx-auto mb-6 object-cover"
                />
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION - NEW FEATURE */}
      <section id="testimonials" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Client Testimonials</h2>
            <p className="text-gray-600">See what our clients say about us</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Rajesh Sharma",
                role: "Business Owner",
                text: "Brixx Space delivered our corporate office before deadline. Excellent quality!",
                rating: 5
              },
              {
                name: "Priya Singh",
                role: "Home Owner",
                text: "Beautiful apartment with all modern amenities. Highly recommended!",
                rating: 5
              },
              {
                name: "Amit Verma", 
                role: "Investor",
                text: "Got excellent ROI on my investment. Professional team!",
                rating: 4
              }
            ].map((testimonial, index) => (
              <div key={index} className="bg-gray-50 p-8 rounded-lg">
                <Quote className="w-8 h-8 text-yellow-600 mb-4" />
                <p className="text-gray-600 mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="flex mr-4">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        className={`w-4 h-4 ${i < testimonial.rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}`}
                      />
                    ))}
                  </div>
                  <div>
                    <div className="font-bold text-gray-900">{testimonial.name}</div>
                    <div className="text-gray-600 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ SECTION - NEW FEATURE */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-gray-600">Find answers to common questions</p>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "What types of properties do you develop?",
                a: "We develop residential complexes, commercial spaces, luxury villas, and business parks."
              },
              {
                q: "How can I invest in your projects?",
                a: "Contact our investment team through the contact form or call us directly for investment opportunities."
              },
              {
                q: "What is your project completion timeline?",
                a: "Timelines vary by project size, typically 18-36 months for large developments."
              },
              {
                q: "Do you provide after-sales support?",
                a: "Yes, we offer 5 years of maintenance and support for all our residential projects."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow">
                <h3 className="text-lg font-bold text-gray-900 mb-2">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINANCIAL ASSISTANCE SECTION */}
      <section id="financial-assistance" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Financial Assistance & Loan Services</h2>
            <p className="text-gray-600">Comprehensive financial solutions for your real estate investment</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {/* Card 1: Bank Partnerships */}
            <div className="bg-blue-50 p-8 rounded-lg border border-blue-200">
              <div className="text-blue-600 mb-4">
                <Building2 className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Bank Partnerships</h3>
              <p className="text-gray-600 mb-6">We have tie-ups with leading banks for easy home loan processing</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">SBI Home Loans</span>
                  <span className="font-semibold text-green-700">7.2% ROI</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">HDFC Bank</span>
                  <span className="font-semibold text-green-700">7.5% ROI</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">ICICI Bank</span>
                  <span className="font-semibold text-green-700">7.4% ROI</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">Axis Bank</span>
                  <span className="font-semibold text-green-700">7.3% ROI</span>
                </div>
              </div>
            </div>

            {/* Card 2: Loan Procedures */}
            <div className="bg-green-50 p-8 rounded-lg border border-green-200">
              <div className="text-green-600 mb-4">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Loan Procedure</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="bg-green-100 text-green-800 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">1</div>
                  <div>
                    <p className="font-semibold text-gray-900">Document Submission</p>
                    <p className="text-gray-600 text-sm">Income proof, ID, address proof, property documents</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 text-green-800 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">2</div>
                  <div>
                    <p className="font-semibold text-gray-900">Bank Verification</p>
                    <p className="text-gray-600 text-sm">Property & credit score verification (2-3 days)</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 text-green-800 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">3</div>
                  <div>
                    <p className="font-semibold text-gray-900">Sanction Letter</p>
                    <p className="text-gray-600 text-sm">Loan approval within 5-7 working days</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="bg-green-100 text-green-800 rounded-full w-8 h-8 flex items-center justify-center mr-3 flex-shrink-0">4</div>
                  <div>
                    <p className="font-semibold text-gray-900">Disbursement</p>
                    <p className="text-gray-600 text-sm">Direct payment to builder/seller</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3: Financial Planning */}
            <div className="bg-yellow-50 p-8 rounded-lg border border-yellow-200">
              <div className="text-yellow-600 mb-4">
                <DollarSign className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Financial Planning</h3>
              <p className="text-gray-600 mb-6">We provide comprehensive financial advisory services</p>
              <ul className="space-y-3 text-gray-700">
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  EMI Planning & Management
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  Tax Benefits Analysis
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  Insurance Guidance
                </li>
                <li className="flex items-center">
                  <CheckCircle className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" />
                  Investment Portfolio Review
                </li>
              </ul>
            </div>
          </div>

          {/* EMI Calculator Component */}
          <EMICalculator />
        </div>
      </section>


      {/* Add this JavaScript for EMI Calculator functionality */}
      <script dangerouslySetInnerHTML={{
        __html: `
          document.addEventListener('DOMContentLoaded', function() {
            // Update value displays and calculate EMI
            function updateEMICalculator() {
              const loanAmount = document.getElementById('loanAmount').value;
              const interestRate = document.getElementById('interestRate').value;
              const loanTenure = document.getElementById('loanTenure').value;
              
              // Update displayed values
              document.getElementById('loanAmountValue').textContent = '₹' + (loanAmount/100000).toFixed(1) + ' L';
              document.getElementById('interestRateValue').textContent = interestRate + '%';
              document.getElementById('loanTenureValue').textContent = loanTenure + ' Years';
              
              // Calculate EMI
              const monthlyInterest = (interestRate / 100) / 12;
              const numberOfMonths = loanTenure * 12;
              
              // EMI Formula: [P x R x (1+R)^N]/[(1+R)^N-1]
              const emi = loanAmount * monthlyInterest * 
                         Math.pow(1 + monthlyInterest, numberOfMonths) / 
                         (Math.pow(1 + monthlyInterest, numberOfMonths) - 1);
              
              const totalPayment = emi * numberOfMonths;
              const totalInterest = totalPayment - loanAmount;
              
              // Update result displays
              document.getElementById('emiAmount').textContent = '₹' + Math.round(emi).toLocaleString();
              document.getElementById('totalInterest').textContent = '₹' + Math.round(totalInterest).toLocaleString();
              document.getElementById('totalPayment').textContent = '₹' + Math.round(totalPayment).toLocaleString();
            }
            
            // Add event listeners to sliders
            document.getElementById('loanAmount').addEventListener('input', updateEMICalculator);
            document.getElementById('interestRate').addEventListener('input', updateEMICalculator);
            document.getElementById('loanTenure').addEventListener('input', updateEMICalculator);
            
            // Initial calculation
            updateEMICalculator();
          });
        `
      }}></script>

          {/* Contact Section */}
         
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Get In Touch</h2>
            <p className="text-gray-600">Fill out the form and we'll get back to you within 24 hours</p>
          </div>
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Contact Information</h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <Phone className="w-6 h-6 text-yellow-600 mr-4 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Phone</p>
                    <p className="text-gray-600">+91 98409 94649</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Mail className="w-6 h-6 text-yellow-600 mr-4 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Email</p>
                    <p className="text-gray-600">velr012006@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-6 h-6 text-yellow-600 mr-4 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Address</p>
                    <p className="text-gray-600">Palayankottai, Tirunelveli, Tamil Nadu</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Clock className="w-6 h-6 text-yellow-600 mr-4 mt-1" />
                  <div>
                    <p className="font-semibold text-gray-900">Business Hours</p>
                    <p className="text-gray-600">Monday - Friday: 9:00 AM - 6:00 PM</p>
                    <p className="text-gray-600">Saturday: 10:00 AM - 4:00 PM</p>
                  </div>
                </div>
              </div>
              
              {/* Office Image */}
              <div className="mt-8">
                <img 
                  src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=500&fit=crop" 
                  alt="Brixx Space Office" 
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
            
            <div>
              <form 
                action="https://formspree.io/f/mvgnkgar" 
                method="POST"
                className="space-y-4"
                id="contactForm"
              >
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2">Your Name *</label>
                  <input 
                    type="text" 
                    id="name"
                    name="name"
                    placeholder="Enter your full name"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2">Your Email *</label>
                  <input 
                    type="email" 
                    id="email"
                    name="email"
                    placeholder="Enter your email address"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-gray-700 mb-2">Phone Number *</label>
                  <input 
                    type="tel" 
                    id="phone"
                    name="phone"
                    placeholder="Enter your phone number"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-gray-700 mb-2">Subject</label>
                  <select 
                    id="subject"
                    name="subject"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Project Information">Project Information</option>
                    <option value="Investment Opportunity">Investment Opportunity</option>
                    <option value="Site Visit Request">Site Visit Request</option>
                    <option value="Loan Assistance">Loan Assistance</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-gray-700 mb-2">Your Message *</label>
                  <textarea 
                    id="message"
                    name="message"
                    placeholder="Tell us about your requirements..."
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition"
                    required
                  ></textarea>
                </div>
                
                {/* Hidden field to identify form source */}
                <input type="hidden" name="_subject" value="New Contact Form Submission from Brixx Space Website" />
                <input type="hidden" name="_replyto" value="velr012006@gmail.com" />
                
                <div className="flex items-center">
                  <input 
                    type="checkbox" 
                    id="consent"
                    name="consent"
                    className="w-4 h-4 text-yellow-600 rounded focus:ring-yellow-500"
                    required
                  />
                  <label htmlFor="consent" className="ml-2 text-gray-700 text-sm">
                    I agree to receive communication from Brixx Space regarding my inquiry
                  </label>
                </div>
                
                <button 
                  type="submit"
                  className="w-full bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-lg font-semibold transition transform hover:-translate-y-1 active:translate-y-0"
                >
                  Send Message
                </button>
                
                <p className="text-gray-500 text-sm text-center mt-2">
                  * Required fields
                </p>
              </form>
              
              {/* Success/Error Message Area */}
              <div id="formMessage" className="mt-4 hidden">
                <div id="successMessage" className="bg-green-50 border border-green-200 text-green-800 px-4 py-3 rounded-lg hidden">
                  <p className="font-semibold">Message Sent Successfully!</p>
                  <p className="text-sm">Thank you for contacting us. We'll get back to you soon.</p>
                </div>
                <div id="errorMessage" className="bg-red-50 border border-red-200 text-red-800 px-4 py-3 rounded-lg hidden">
                  <p className="font-semibold">Something went wrong!</p>
                  <p className="text-sm">Please try again or contact us directly at velr012006@gmail.com</p>
                </div>
              </div>
              
              {/* WhatsApp Quick Contact */}
              <div className="mt-8 bg-green-50 border border-green-200 rounded-lg p-6">
                <h4 className="text-lg font-bold text-gray-900 mb-3">Quick Contact via WhatsApp</h4>
                <p className="text-gray-600 mb-4 text-sm">Click below to start a WhatsApp chat</p>
                <a 
                  href="https://wa.me/919840994649?text=Hello%20Brixx%20Space%2C%20I%20would%20like%20to%20know%20more%20about%20your%20projects"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition"
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.826 9.826 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.495-8.411"/>
                  </svg>
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* NEWSLETTER SECTION - NEW FEATURE */}
      <div className="bg-gray-900 text-white py-16">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-3xl font-bold mb-4">Subscribe to Our Newsletter</h3>
          <p className="text-gray-400 mb-8">Get updates on new projects and investment opportunities</p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow px-4 py-3 rounded-lg text-gray-900"
            />
            <button 
              type="submit" 
              className="bg-yellow-600 hover:bg-yellow-700 text-white px-8 py-3 rounded-lg font-semibold"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

           {/* Footer */}
      <footer className="bg-gray-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="text-xl font-bold mb-4">Brixx Space</h4>
              <p className="text-gray-400">Building dreams into reality with excellence and innovation.</p>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><a href="#home" className="text-gray-400 hover:text-yellow-600 transition">Home</a></li>
                <li><a href="#about" className="text-gray-400 hover:text-yellow-600 transition">About</a></li>
                <li><a href="#services" className="text-gray-400 hover:text-yellow-600 transition">Services</a></li>
                <li><a href="#projects" className="text-gray-400 hover:text-yellow-600 transition">Projects</a></li>
                <li><a href="#financial-assistance" className="text-gray-400 hover:text-yellow-600 transition">Financial Help</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Services</h4>
              <ul className="space-y-2">
                <li className="text-gray-400 hover:text-yellow-600 transition cursor-pointer">Commercial Spaces</li>
                <li className="text-gray-400 hover:text-yellow-600 transition cursor-pointer">Residential Projects</li>
                <li className="text-gray-400 hover:text-yellow-600 transition cursor-pointer">Investment Plans</li>
                <li className="text-gray-400 hover:text-yellow-600 transition cursor-pointer">Property Management</li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-bold mb-4">Connect With Us</h4>
              <p className="text-gray-400 mb-4">Follow us on social media for updates</p>
              <div className="flex space-x-4">
                <a 
                  href="https://facebook.com/brixxspace" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full transition transform hover:scale-110"
                  aria-label="Facebook"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a 
                  href="https://twitter.com/brixxspace" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-sky-500 hover:bg-sky-600 text-white p-3 rounded-full transition transform hover:scale-110"
                  aria-label="Twitter/X"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                </a>
                <a 
                  href="https://instagram.com/brixxspace" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-pink-600 hover:bg-pink-700 text-white p-3 rounded-full transition transform hover:scale-110"
                  aria-label="Instagram"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </a>
                <a 
                  href="https://linkedin.com/company/brixxspace" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-blue-700 hover:bg-blue-800 text-white p-3 rounded-full transition transform hover:scale-110"
                  aria-label="LinkedIn"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </a>
                <a 
                  href="https://youtube.com/c/brixxspace" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-red-600 hover:bg-red-700 text-white p-3 rounded-full transition transform hover:scale-110"
                  aria-label="YouTube"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </a>
              </div>
              <div className="mt-6 space-y-2">
                <p className="text-gray-400 flex items-center">
                  <Phone className="w-4 h-4 mr-2" />
                  <span>+91 98409 94649</span>
                </p>
                <p className="text-gray-400 flex items-center">
                  <Mail className="w-4 h-4 mr-2" />
                  <span>info@brixxspace.com</span>
                </p>
                <p className="text-gray-400 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span>Tirunelveli, Tamil Nadu</span>
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400">&copy; {new Date().getFullYear()} Brixx Space. All rights reserved.</p>
            <p className="text-gray-500 text-sm mt-2">Premium Real Estate Development & Infrastructure Solutions</p>
          </div>
        </div>
      </footer>
      {/* BACK TO TOP BUTTON - NEW FEATURE */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`fixed bottom-8 right-8 bg-yellow-600 text-white p-3 rounded-full shadow-lg hover:bg-yellow-700 transition-all duration-300 z-40 ${
          scrolled ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-6 h-6" />
      </button>
    
    </div>
  );
}