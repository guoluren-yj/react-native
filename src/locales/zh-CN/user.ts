export default {
  user: {
    account: {
      title: '账号管理',
      editTips: '修改成功后，可通过新手机号登录',
      loginOff: '注销账号'
    },
    editAccount: {
      title: '修改手机号',
      message: {
        loading: '修改中...',
        success: '修改成功'
      },
      phoneNumber: {
        title: '当前手机号',
        placeholder: '请输入登录密码'
      },
      password: {
        message: '登录密码不能为空',
        placeholder: '请输入登录密码'
      },
      userName: {
        message: '新手机号不能为空',
        messageErr: '新手机号不能为空',
        placeholder: '请输入新手机号'
      },
      verifCode: {
        message: '短信验证码不能为空',
        getCode: '获取验证码',
        count: '秒后重试',
        placeholder: '请输入短信验证码'
      }
    },
    logoff: {
      title: '注销账号',
      message: {
        loading: '注销中...',
        success: '注销成功',
        title: '确定要注销账号？'
      },
      content: {
        title: `账户注销请注意以下事项：
• 数据清除：注销完成后，所有账户信息、客户数据及历史记录将被永久删除且不可恢复，请确保已提前备份。
• 服务终止：系统访问权限将立即关闭，包括移动端、API接口及第三方集成功能。
• 费用与权益：账户余额、未消耗服务或权益将自动失效，恕不退还(如有特殊约定除外）。
• 后续影响：若需重新使用，需重新注册并配置数据。`,
        tips: ' 注销成功后将账户所有数据将永久删除不可恢复，请慎重考虑'
      }
    },
    changeCompany: {
      title: '切换公司',
      selectCompany: '请选择公司',
      error: '当前公司不是平台租户，请联系平台管理员！',
      error1: '当前公司已禁用，暂时无法登录！请联系平台管理员！',
      error2: '登录失败，您暂无当前应用权限，请联系贵司管理员！'
    },
    appUpdate: {
      title: '版本更新',
      item: {
        title: 'CRM管理',
        newTitle: '最新版本：',
        currentTitle: '当前版本：'
      },
      versionNewTitle: '最新版本更新内容：',
      versionTitle: '当前已经是最新版本',
      downTitle: '下载安装最新版本',
      permission: {
        title: '需要文件存储权限才能下载文件',
        content: '请前往设置开启文件存储权限'
      },
      down: {
        err: '缺少下载地址',
        err1: '请联系客服下载',
        update: '更新',
        loading: '正在下载...'
      }
    },
    agreement: {
      server: '用户协议',
      privacy: '隐私政策',
      des: '本应用尊重并保护所有用户的个人隐私权。为了给您提供更准确、更有个性化的服务，本应用会按照隐私政策的规定使用和披露您的个人信息。可阅读',
      and: '和',
      message: {
        agree: '同意',
        disAgree: '不同意'
      }
    }
  },
  login: {
    noLogin: '账号未登录请登录',
    tokenExpired: '登录已失效请重新登录',
    confirm: '去登录',
    cancel: '取消',
    tip: '提示',
    needLogin: '该服务需要登录'
  }
};
