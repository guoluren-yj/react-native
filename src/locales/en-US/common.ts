export default {
  request: {
    defaultFail: 'service failure'
  },
  http: {
    fail: 'There is a network glitch. Please try again later!'
  },
  pagination: {
    more: 'No more',
    total: 'Total {{total}} items',
    noData: 'No data available'
  },
  message: {
    loading: 'Loading...',
    checkDuplicate: 'Checking for duplicates...',
    saveSuccess: 'Saved successfully',
    actionSuccess: 'Operation successful',
    editSuccess: 'Edited successfully',
    actionLoading: 'Operation in progress...',
    exitConfirmation: 'Exit Confirmation',
    startDateCannotExceedEndDate: 'The start date cannot be later than the end date',
    pleaseSelectAtLeastOneData: 'Please select at least one piece of data!',
    deleteConfirmation: 'Delete Confirmation',
    deleteConfirmationSubTitle: 'Are you sure you want to delete?'
  },
  modalContent: {
    exitEdit: 'The data has not been saved. Do you want to cancel editing?'
  },
  schema: {
    select: {
      placeholder: 'Please select'
    },
    input: {
      placeholder: 'Please enter'
    }
  },
  navigatorTopText: {
    seletePerson: 'Select Person',
    selectCustomer: 'Select Customer'
  },
  button: {
    iSee: 'I understand',
    confirm: 'Confirm',
    cancel: 'Cancel',
    reset: 'Reset',
    title: 'Prompt',
    goSetting: 'Go to Settings',
    thinkAgain: 'Think again'
  },
  constants: {
    'PKS_EBICYCLE_FAULT_ENABLE.0': 'Not available for rent',
    'PKS_EBICYCLE_FAULT_ENABLE.1': 'Available for rent',

    'PKS_CLUE_CLIENT.1': 'Lead',
    'PKS_CLUE_CLIENT.2': 'Customer',

    'PKS_CLIENT_STATUS.0': 'Inactive',
    'PKS_CLIENT_STATUS.1': 'Active'
  }
};
