package com.example.emi.service;

import com.example.emi.dto.EmiRequest;
import com.example.emi.dto.EmiResponse;
import org.springframework.stereotype.Service;

@Service
public class EmiService {

    public EmiResponse calculateEmi(EmiRequest request) {
        double p = request.getPrincipal();
        double annualRate = request.getAnnualRate();
        int n = request.getTenureMonths();

        // Monthly interest rate
        double r = (annualRate / 12.0) / 100.0;

        // EMI Formula: [P x R x (1+R)^N] / [(1+R)^N - 1]
        double compoundFactor = Math.pow(1 + r, n);
        double emi = (p * r * compoundFactor) / (compoundFactor - 1);

        double totalPayment = emi * n;
        double totalInterest = totalPayment - p;

        // Round to 2 decimal places
        emi = Math.round(emi * 100.0) / 100.0;
        totalInterest = Math.round(totalInterest * 100.0) / 100.0;
        totalPayment = Math.round(totalPayment * 100.0) / 100.0;

        return new EmiResponse(emi, totalInterest, totalPayment);
    }
}
