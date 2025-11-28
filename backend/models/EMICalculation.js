const mongoose = require('mongoose');

const emiSchema = new mongoose.Schema({
    principal: { type: Number, required: true },
    interestRate: { type: Number, required: true },
    loanTerm: { type: Number, required: true },
    emi: { type: Number, required: true },
    totalInterest: { type: Number, required: true },
    totalPayment: { type: Number, required: true },
    propertyId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Property',
        required: false
    },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('EMICalculation', emiSchema);

