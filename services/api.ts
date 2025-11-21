
import { ApiResponse, CashFlowEntry, DashboardData, Instrument, InstrumentDetail, EntityInfo, InvestorRegistrationRequest, InvestorReport, InvestmentSummary, RepaymentEntry, CKYCStatus, SessionTokenResponse } from '../types';

// Hardcoded for demonstration purposes
const BASE_URL = 'https://invest.altifiuat.in/wm/api';
const PARTNER_ID = '18b1310e-189a-4bae-8e4c-59d200981ed4';
const INVESTOR_ID = 'Inv_1760117651796';

// --- MOCK DATA STORE ---

const MOCK_INSTRUMENTS: Instrument[] = [
  {
    isinId: "INE982X07341",
    instrumentName: "Satya Micro Capital NCD",
    interestPaymentFrequency: "Monthly",
    principalPaymentFrequency: "Monthly",
    ratingId: 8,
    maturityDate: "2025-10-19T18:30:00.000+00:00",
    rating: "BBB+",
    product: "NCD",
    status: "Active",
    yield: 13.25,
    preTaxReturn: 0.1325,
    pricePerUnit: 251175.35,
    lotSize: 1,
    exchangeType: "BOTH",
    typeOfNcd: "Listed",
    issuer: "Satya Micro Capital"
  },
  {
    isinId: "INE615R07117",
    instrumentName: "TRUCAP FINANCE LIMITED",
    interestPaymentFrequency: "MONTHLY",
    principalPaymentFrequency: "QUARTERLY",
    ratingId: 9,
    maturityDate: "2025-12-05T18:30:00.000+00:00",
    rating: "BBB",
    product: "NCD",
    status: "Active",
    yield: 13.25,
    preTaxReturn: 0.1325,
    pricePerUnit: 67511.33,
    lotSize: 1,
    exchangeType: "BOTH",
    typeOfNcd: "Listed",
    issuer: "TRUCAP FINANCE"
  },
  {
    isinId: "INE134E07AM3",
    instrumentName: "Power Finance Corporation",
    interestPaymentFrequency: "ANNUALLY",
    principalPaymentFrequency: "MATURITY",
    ratingId: 1,
    maturityDate: "2031-01-21T18:30:00.000+00:00",
    rating: "AAA",
    product: "NCD",
    status: "Active",
    yield: 7.8,
    preTaxReturn: 0.078,
    pricePerUnit: 100000,
    lotSize: 10,
    exchangeType: "NSE",
    typeOfNcd: "Listed",
    issuer: "Power Finance Corp"
  }
];

// Initial holdings to show some data
let investorHoldings: InvestmentSummary[] = [
  {
    dateOfInvestment: "2024-01-15",
    issuerName: "TRUCAP FINANCE LIMITED",
    isinCode: "INE615R07117",
    noOfUnits: 2,
    amountInvested: 135022.66,
    faceValue: 100000,
    principalOutstanding: 135022.66,
    premiumPaid: 0,
    yield: 13.25,
    product: "NCD",
    maturityDate: "2025-12-05",
    frequencyOfPrincipalRepayment: "QUARTERLY",
    currentValue: 142000.00
  }
];

// Mock Wallet Balance
let mockWalletBalance = 50000.00;

// --- API SERVICE ---

export const apiService = {
  getDashboard: async (): Promise<ApiResponse<DashboardData>> => {
    try {
      // Calculate dynamic totals based on current holdings
      const totalInvestment = investorHoldings.reduce((sum, item) => sum + item.amountInvested, 0);
      const currentValue = investorHoldings.reduce((sum, item) => sum + item.currentValue, 0);
      const gains = currentValue - totalInvestment;
      const countNCD = investorHoldings.filter(i => i.product === 'NCD').length;
      const countGSEC = investorHoldings.filter(i => i.product === 'G-SEC').length;

      const dashboardData: DashboardData = {
        totalInvestments: totalInvestment,
        totalReturns: gains, 
        totalOutStanding: currentValue,
        earningsTillDate: gains * 0.8, // Mock earnings logic
        totalInstruments: investorHoldings.length,
        totalInvestmentAmount: totalInvestment,
        totalMaturedAmount: 0,
        totalCurrentValue: currentValue,
        totalGains: gains,
        averageYield: investorHoldings.length > 0 
          ? investorHoldings.reduce((sum, item) => sum + item.yield, 0) / investorHoldings.length 
          : 0,
        walletBalance: mockWalletBalance,
        portfolioByProduct: [
          { 
            product: "NCD", 
            count: countNCD, 
            totalAmount: investorHoldings.filter(i => i.product === 'NCD').reduce((sum, i) => sum + i.currentValue, 0), 
            percentage: investorHoldings.length ? (countNCD / investorHoldings.length) * 100 : 0 
          },
          { 
            product: "G-SEC", 
            count: countGSEC, 
            totalAmount: investorHoldings.filter(i => i.product === 'G-SEC').reduce((sum, i) => sum + i.currentValue, 0), 
            percentage: investorHoldings.length ? (countGSEC / investorHoldings.length) * 100 : 0 
          }
        ]
      };

      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            status: "SUCCESS",
            content: {
              code: "S006",
              message: "Investor dashboard retrieved successfully",
              data: dashboardData
            }
          });
        }, 600);
      });
    } catch (error) {
      console.error("Error fetching dashboard:", error);
      throw error;
    }
  },

  getInstruments: async (): Promise<ApiResponse<Instrument[]>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "SUCCESS",
          content: {
            code: "S005",
            message: "Found instruments",
            data: MOCK_INSTRUMENTS,
            pagination: { page: 0, offset: 10, totalCount: MOCK_INSTRUMENTS.length }
          }
        });
      }, 600);
    });
  },

  getInstrumentDetails: async (isinId: string): Promise<ApiResponse<{ instrument: InstrumentDetail }>> => {
    const bond = MOCK_INSTRUMENTS.find(b => b.isinId === isinId);
    if (!bond) throw new Error("Bond not found");

    // Mock extended details
    const details: InstrumentDetail = {
      ...bond,
      faceValue: 100000,
      coupon: 12.5,
      dateOfIssue: "2023-01-01T00:00:00.000+00:00",
      securityCover: "1.25x",
      debentureTrusteeName: "Catalyst Trusteeship Limited",
      modeOfIssue: "Private Placement",
      instrumentRepaymentSchedules: [
        {
          id: 1,
          repaymentDate: "2024-06-30T00:00:00.000+00:00",
          principal: 0,
          interest: 12500,
          recordDate: "2024-06-15T00:00:00.000+00:00",
          paid: true
        },
        {
          id: 2,
          repaymentDate: "2024-12-31T00:00:00.000+00:00",
          principal: 0,
          interest: 12500,
          recordDate: "2024-12-15T00:00:00.000+00:00",
          paid: false
        },
        {
          id: 3,
          repaymentDate: bond.maturityDate,
          principal: 100000,
          interest: 12500,
          recordDate: "2025-12-15T00:00:00.000+00:00",
          paid: false
        }
      ]
    };

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "SUCCESS",
          content: {
            code: "S005",
            message: "Instrument details retrieved successfully",
            data: { instrument: details }
          }
        });
      }, 800);
    });
  },

  getEntityInfo: async (isinId: string): Promise<ApiResponse<EntityInfo>> => {
    // Mock entity info based on bond
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "SUCCESS",
          content: {
            code: "S005",
            message: "Entity info retrieved",
            data: {
              basicInfo: {
                name: "Sample Finance Ltd",
                briefNote: "A leading NBFC in India focusing on MSME and vehicle finance. Established in 1995 with a strong track record of growth and profitability.",
                incorporationDate: "1995-05-20",
                link: "https://example.com"
              },
              financialInfo: {
                totalAssets: 54000000000,
                revenue: 8500000000,
                networth: 12000000000,
                profitAfterTax: 1500000000,
                year: "FY24"
              }
            }
          }
        });
      }, 700);
    });
  },

  registerInvestor: async (data: InvestorRegistrationRequest): Promise<any> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "SUCCESS",
          content: {
            code: "S005",
            message: "Investor registration submitted successfully.",
            data: {
              investorId: `Inv_${Date.now()}`,
              registrationStatus: "SUBMITTED"
            }
          }
        });
      }, 1500);
    });
  },

  // KYC APIs
  getCkycSearch: async (pan: string, dob: string): Promise<ApiResponse<CKYCStatus>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "SUCCESS",
          content: {
            code: "S005",
            message: "CKYC record found",
            data: {
              status: "Active",
              nameMatch: true,
              name: "SAGNIK MITRA",
              code: 0,
              message: "Success"
            }
          }
        });
      }, 1200);
    });
  },

  verifyAadhaar: async (aadhaar: string): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(true);
      }, 2000);
    });
  },

  // Platform Action API
  getInvestorSessionToken: async (): Promise<ApiResponse<SessionTokenResponse>> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "SUCCESS",
          content: {
            code: "S001",
            message: "Session generated",
            data: {
              sessionId: `sess_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
              partnerId: PARTNER_ID,
              investorId: INVESTOR_ID
            }
          }
        });
      }, 800);
    });
  },

  checkAvailability: async (isinId: string, unit: number): Promise<number> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(2000); 
      }, 500);
    });
  },

  calculateTaxReturn: async (isinId: string, unit: number): Promise<CashFlowEntry[]> => {
    const bond = MOCK_INSTRUMENTS.find(b => b.isinId === isinId);
    if (!bond) throw new Error("Bond not found");

    return new Promise((resolve) => {
      setTimeout(() => {
        const currentYear = new Date().getFullYear();
        const interestPerYear = bond.pricePerUnit * unit * (bond.yield / 100);
        
        const cashflows: CashFlowEntry[] = [
          {
            repaymentDate: `${currentYear + 1}-12-31`,
            preTaxReturnCashflow: interestPerYear,
            postTaxReturnCashflow: interestPerYear * 0.9
          },
          {
            repaymentDate: `${currentYear + 2}-12-31`,
            preTaxReturnCashflow: (bond.pricePerUnit * unit) + interestPerYear,
            postTaxReturnCashflow: (bond.pricePerUnit * unit) + (interestPerYear * 0.9)
          }
        ];
        resolve(cashflows);
      }, 800);
    });
  },

  purchaseBond: async (isinId: string, unit: number, paymentMethod: string): Promise<number> => {
    const bond = MOCK_INSTRUMENTS.find(b => b.isinId === isinId);
    
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (bond) {
          const amount = bond.pricePerUnit * unit;
          
          // If paying by wallet, deduct funds
          if (paymentMethod === 'WALLET') {
            if (mockWalletBalance < amount) {
              reject("Insufficient funds in wallet");
              return;
            }
            mockWalletBalance -= amount;
          }

          // Update in-memory store to reflect purchase in Portfolio
          const newInvestment: InvestmentSummary = {
            dateOfInvestment: new Date().toISOString().split('T')[0],
            issuerName: bond.issuer || bond.instrumentName,
            isinCode: bond.isinId,
            noOfUnits: unit,
            amountInvested: amount,
            faceValue: bond.pricePerUnit,
            principalOutstanding: amount,
            premiumPaid: 0,
            yield: bond.yield,
            product: bond.product,
            maturityDate: bond.maturityDate.split('T')[0],
            frequencyOfPrincipalRepayment: bond.principalPaymentFrequency,
            currentValue: amount // Simplified for mock
          };
          
          investorHoldings = [newInvestment, ...investorHoldings];
          resolve(Math.floor(Math.random() * 1000000000000000));
        } else {
          reject("Bond not found");
        }
      }, 1500);
    });
  },

  addFunds: async (amount: number): Promise<boolean> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        mockWalletBalance += amount;
        resolve(true);
      }, 1200);
    });
  },

  getInvestorReport: async (): Promise<ApiResponse<InvestorReport>> => {
    // Mock repayments based on holdings context
    const repaymentSummary: RepaymentEntry[] = [
      {
        instrumentName: "TRUCAP FINANCE LIMITED",
        isinId: "INE615R07117",
        repaymentDate: "2024-04-05",
        principalAmount: 0,
        interestAmount: 4471.87,
        totalAmount: 4471.87,
        status: "PAID"
      },
      {
        instrumentName: "TRUCAP FINANCE LIMITED",
        isinId: "INE615R07117",
        repaymentDate: "2024-07-05",
        principalAmount: 0,
        interestAmount: 4471.87,
        totalAmount: 4471.87,
        status: "PAID"
      },
      {
        instrumentName: "TRUCAP FINANCE LIMITED",
        isinId: "INE615R07117",
        repaymentDate: "2024-10-05",
        principalAmount: 0,
        interestAmount: 4471.87,
        totalAmount: 4471.87,
        status: "PENDING"
      }
    ];

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          status: "SUCCESS",
          content: {
            code: "S007",
            message: "Investor report retrieved successfully",
            data: {
              investor: {
                name: "Sagnik Mitra",
                contactNumber: "+919876543210",
                email: "sagnik.mitra@example.com"
              },
              periodSelected: {
                from: "2024-01-01",
                to: "2025-12-31"
              },
              investmentSummary: investorHoldings,
              repaymentSummary: repaymentSummary,
              generatedOn: new Date().toISOString().split('T')[0]
            }
          }
        });
      }, 800);
    });
  }
};
