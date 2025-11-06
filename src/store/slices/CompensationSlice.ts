import { createSlice, PayloadAction } from "@reduxjs/toolkit"
import payslips from 'assets/payslip.json'

type PayslipState = {
  payslips: PaySlipModel[]
}

const CompensationSlice = createSlice({
  name: "payslip",
  initialState: {
    payslips,
  } as PayslipState,
  reducers: {
    setPayslips: (state, action: PayloadAction<PaySlipModel[]>) => {
      state.payslips = action.payload
    },
  },
})

export const PayslipActions = CompensationSlice.actions
export default CompensationSlice.reducer