
export interface Instrument {
  isinId: string;
  instrumentName: string;
  interestPaymentFrequency: string;
  principalPaymentFrequency: string;
  ratingId: number;
  maturityDate: string;
  rating: string;
  product: string;
  status: string;
  yield: number;
  preTaxReturn: number;
  pricePerUnit: number;
  minInvestmentAmount?: number;
  lotSize: number;
  exchangeType: string;
  typeOfNcd: string;
  issuer?: string;
  cins?: string[];
}

export interface DashboardData {
  totalInvestments: number;
  totalReturns: number;
  totalOutStanding: number;
  earningsTillDate: number;
  totalInstruments: number;
  totalInvestmentAmount: number;
  totalMaturedAmount: number;
  totalCurrentValue: number;
  totalGains: number;
  averageYield: number;
  walletBalance?: number;
  portfolioByProduct: Array<{
    product: string;
    count: number;
    totalAmount: number;
    percentage: number;
  }>;
}

export interface InvestorRegistrationRequest {
  referenceInfo: {
    userIdentifier: string;
  };
  investorType: "INDIVIDUAL" | "NON-INDIVIDUAL" | "CORPORATE";
  investorPersonalDetails: {
    name: string;
    mobileNo: string;
    email: string;
    dateOfBirth: string;
    genderType: string;
    citizenshipCountry: string;
    vectors: Array<{
      type: "PANCARD" | "AADHAAR";
      identifierNumber: string;
      name?: string;
      fatherName?: string;
    }>;
    addressDetails: Array<{
      type: "PERMANENT" | "CORRESPONDENCE";
      line1: string;
      city: string;
      state: string;
      pincode: string;
      country: string;
    }>;
  };
  bankInfo: Array<{
    accountNumber: string;
    ifscCode: string;
    bankName: string;
    primaryAccount: boolean;
  }>;
}

export interface CashFlowEntry {
  repaymentDate: string;
  preTaxReturnCashflow: number;
  postTaxReturnCashflow: number;
}

// Portfolio Types
export interface InvestmentSummary {
  dateOfInvestment: string;
  issuerName: string;
  isinCode: string;
  noOfUnits: number;
  amountInvested: number;
  faceValue: number;
  principalOutstanding: number;
  premiumPaid: number;
  yield: number;
  product: string;
  maturityDate: string;
  frequencyOfPrincipalRepayment: string;
  currentValue: number;
}

export interface RepaymentEntry {
  instrumentName: string;
  isinId: string;
  repaymentDate: string;
  principalAmount: number;
  interestAmount: number;
  totalAmount: number;
  status: "PAID" | "PENDING";
}

export interface InvestorReport {
  investor: {
    name: string;
    contactNumber: string;
    email: string;
  };
  periodSelected: {
    from: string;
    to: string;
  };
  investmentSummary: InvestmentSummary[];
  repaymentSummary: RepaymentEntry[];
  generatedOn: string;
}

// Bond Details Specific Types
export interface InstrumentSchedule {
  id: number;
  repaymentDate: string;
  principal: number;
  interest: number;
  recordDate: string;
  paid: boolean;
}

export interface InstrumentDetail extends Instrument {
  instrumentRepaymentSchedules: InstrumentSchedule[];
  faceValue: number;
  coupon: number;
  dateOfIssue: string;
  securityCover?: string;
  debentureTrusteeName?: string;
  modeOfIssue?: string;
}

export interface EntityInfo {
  basicInfo: {
    name: string;
    briefNote: string;
    incorporationDate: string;
    link?: string;
  };
  financialInfo: {
    totalAssets: number;
    revenue: number;
    networth: number;
    profitAfterTax: number;
    year: string;
  };
}

// KYC Types
export interface CKYCStatus {
  status: "Active" | "Inactive";
  nameMatch: boolean;
  name: string;
  code: number;
  message: string;
}

export interface SessionTokenResponse {
  sessionId: string;
  partnerId: string;
  investorId: string;
}

export interface ApiResponse<T> {
  status: string;
  content: {
    code: string;
    message: string;
    data: T;
    pagination?: {
      page: number;
      offset: number;
      totalCount: number;
    };
  };
}
