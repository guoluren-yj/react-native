export default {
  user: {
    account: {
      title: 'Account Management',
      editTips: 'After successful modification, you can log in with the new phone number.',
      loginOff: 'Deactivate Account'
    },
    editAccount: {
      title: 'Modify Phone Number',
      message: {
        loading: 'Modifying...',
        success: 'Modified successfully'
      },
      phoneNumber: {
        title: 'Current Phone Number',
        placeholder: 'Please enter your login password'
      },
      password: {
        message: 'Login password cannot be empty',
        placeholder: 'Please enter your login password'
      },
      userName: {
        message: 'New phone number cannot be empty',
        messageErr: 'New phone number cannot be empty',
        placeholder: 'Please enter your new phone number'
      },
      verifCode: {
        message: 'SMS verification code cannot be empty',
        getCode: 'Get Verification Code',
        count: 'Second retry',
        placeholder: 'SMS code'
      }
    },
    logoff: {
      title: 'Deactivate Account',
      message: {
        loading: 'Deactivating...',
        success: 'Deactivated successfully',
        title: 'Are you sure you want to deactivate your account?'
      },
      content: {
        title: `Please note the following when deactivating your account:
• Data Clearance: After deactivation, all account information, customer data, and historical records will be permanently deleted and cannot be recovered. Please ensure you have backed up your data in advance.
• Service Termination: System access rights will be immediately closed, including mobile access, API interfaces, and third-party integration functions.
• Fees and Benefits: Account balances, unconsumed services, or benefits will automatically expire and are non-refundable (unless otherwise specified in special agreements).
• Subsequent Impact: If you need to reuse the service, you will need to re-register and reconfigure your data.`,
        tips: 'After successful deactivation, all account data will be permanently deleted and cannot be recovered. Please consider carefully.'
      }
    },
    changeCompany: {
      title: 'Switch Company',
      selectCompany: 'Please select a company',
      error: 'Current company is not a platform tenant. Please contact the platform administrator!',
      error1:
        'Current company is disabled. Login is not possible at the moment. Please contact the platform administrator!',
      error2:
        'Login failed. You do not have the current application permission. Please contact your company administrator!'
    },
    appUpdate: {
      title: 'Version Update',
      item: {
        title: 'CRM Management',
        newTitle: 'Latest Version:',
        currentTitle: 'Current Version:'
      },
      versionNewTitle: 'Update Content for the Latest Version:',
      versionTitle: 'You are already using the latest version',
      downTitle: 'Download and Install the Latest Version',
      permission: {
        title: 'File storage permission is required to download files',
        content: 'Please go to settings to enable file storage permission'
      },
      down: {
        err: 'Download URL is missing',
        err1: 'Please contact customer service for download',
        update: 'Update',
        loading: 'Downloading...'
      }
    },
    agreement: {
      server: 'User Agreement',
      privacy: 'Privacy Policy',
      des: 'This application respects and protects the personal privacy rights of all users. In order to provide you with more accurate and personalized services, this application will use and disclose your personal information in accordance with the provisions of the Privacy Policy. You can read the',
      and: 'and',
      message: {
        agree: 'Agree',
        disAgree: 'Disagree'
      }
    }
  },
  login: {
    noLogin: 'Account not logged in. Please log in.',
    tokenExpired: 'Login session has expired. Please log in again.',
    confirm: 'Go to login',
    cancel: 'Cancel',
    tip: 'Tip',
    needLogin: 'This service requires login.'
  }
};
