export default {
  home: {
    title: '首页',
    filter: {
      title: '数据筛选',
      all: '全部',
      select: '请选择',
      taskStatus: {
        title: '日程状态筛选'
      },
      userType: {
        title: '日程负责人筛选',
        enum: {
          self: '本人的',
          under: '下属的'
        }
      },
      searchUserIds: {
        title: '指定人员'
      },
      groupCodes: {
        title: '指定部门'
      }
    },
    list: {
      filter: '筛选',
      calendarTask: '日历任务',
      week: {
        day: '日',
        one: '一',
        two: '二',
        three: '三',
        four: '四',
        five: '五',
        six: '六'
      },
      addModal: {
        addClue: '添加线索',
        addClient: '添加客户',
        addTaskClue: '线索任务',
        addTaskClient: '客户任务',
        followClue: '跟进线索',
        followClient: '跟进客户',
        add: '新增'
      },
      year: '年',
      month: '月',
      drawerContent: {
        changeCompany: '切换公司',
        update: '版本更新',
        account: '账号管理',
        exit: '退出登录',
        exitTitle: '确定要退出登录？'
      },
      empty: {
        title: '今天还没有安排日程哦'
      }
    }
  }
};
