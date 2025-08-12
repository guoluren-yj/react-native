export default {
  home: {
    title: 'ホーム',
    filter: {
      title: 'データフィルター',
      all: 'すべて',
      select: '選択してください',
      taskStatus: {
        title: 'スケジュール状態フィルター'
      },
      userType: {
        title: 'スケジュール担当者フィルター',
        enum: {
          self: '自分の',
          under: '部下の'
        }
      },
      searchUserIds: {
        title: '指定担当者'
      },
      groupCodes: {
        title: '指定部署'
      }
    },
    list: {
      filter: 'フィルター',
      calendarTask: 'タスクカレンダー',
      week: {
        day: '日',
        one: '月',
        two: '火',
        three: '水',
        four: '木',
        five: '金',
        six: '土'
      },
      addModal: {
        addClue: 'リード追加',
        addClient: '顧客追加',
        addTaskClue: 'リードタスク',
        addTaskClient: '顧客タスク',
        followClue: 'リードフォロー',
        followClient: '顧客フォロー',
        add: '新規追加'
      },
      year: '年',
      month: '月',
      drawerContent: {
        changeCompany: '会社を切り替える',
        update: 'バージョン更新',
        account: 'アカウント管理',
        exit: 'ログアウト',
        exitTitle: 'ログアウトしてもよろしいですか？'
      },
      empty: {
        title: '本日はまだスケジュールがありません'
      }
    }
  }
};
