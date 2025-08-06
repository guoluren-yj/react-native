export default {
  request: {
    defaultFail: '服务异常'
  },
  http: {
    fail: '网络开小差，请稍后再试！'
  },
  pagination: {
    more: '没有更多',
    total: '共{{total}}条',
    noData: '暂无数据'
  },
  message: {
    delLoading: '删除中...',
    delSuccess: '删除成功',
    loading: '加载中...',
    checkDuplicate: '查重中...',
    saveSuccess: '保存成功',
    actionSuccess: '操作成功',
    editSuccess: '修改成功',
    saveLoading: '保存中...',
    actionLoading: '操作中...',
    exitConfirmation: '退出确认',
    startDateCannotExceedEndDate: '开始日期不能超过结束日期',
    pleaseSelectAtLeastOneData: '请至少选择一条数据！',
    deleteConfirmation: '删除确认',
    deleteConfirmationSubTitle: '确定删除吗？'
  },
  modalContent: {
    exitEdit: '资料尚未保存，是否取消编辑?'
  },
  schema: {
    select: {
      placeholder: '请选择'
    },
    input: {
      placeholder: '请输入'
    }
  },
  navigatorTopText: {
    seletePerson: '选择人员',
    selectCustomer: '选择客户'
  },
  button: {
    iSee: '我知道了',
    confirm: '确定',
    cancel: '取消',
    reset: '重置',
    title: '提示',
    goSetting: '去设置',
    thinkAgain: '再想想',
    collapse: '收起',
    expand: '展开'
  },
  constants: {
    'PKS_EBICYCLE_FAULT_ENABLE.0': '不可租',
    'PKS_EBICYCLE_FAULT_ENABLE.1': '可租',

    'PKS_CLUE_CLIENT.1': '线索',
    'PKS_CLUE_CLIENT.2': '客户',

    'PKS_CLIENT_STATUS.0': '未启动',
    'PKS_CLIENT_STATUS.1': '已启动'
  },
  validate: {
    money: '请输入的数字，最多小数点后两位',
    phone: '请输入正确的手机号',
    email: '请输入正确的邮箱',
    stringMinMax: `长度需在{{min}} - {{max}}字`
  }
};
