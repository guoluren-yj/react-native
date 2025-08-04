export default {
  home: {
    title: 'Home',
    filter: {
      title: 'Data Filtering',
      all: 'All',
      select: 'Please select',
      taskStatus: {
        title: 'Schedule Status Filter'
      },
      userType: {
        title: 'Schedule Owner Filter',
        enum: {
          self: 'My own',
          under: 'Subordinates'
        }
      },
      searchUserIds: {
        title: 'Specified Personnel'
      },
      groupCodes: {
        title: 'Specified Department'
      }
    },
    list: {
      filter: 'Filter',
      calendarTask: 'Calendar Tasks',
      week: {
        day: 'Sun',
        one: 'Mon',
        two: 'Tue',
        three: 'Wed',
        four: 'Thu',
        five: 'Fri',
        six: 'Sat'
      },
      addModal: {
        addClue: 'Add Lead',
        addClient: 'Add Customer',
        addTaskClue: 'Lead Task',
        addTaskClient: 'Customer Task',
        followClue: 'Follow Up Lead',
        followClient: 'Follow Up Customer',
        add: 'Add'
      },
      year: 'Year',
      month: 'Month',
      drawerContent: {
        changeCompany: 'Switch Company',
        update: 'Version Update',
        account: 'Account Management',
        exit: 'Log Out',
        exitTitle: 'Are you sure you want to log out?'
      },
      empty: {
        title: 'No schedule arranged for today yet'
      }
    }
  }
};
