export default {
  schemaFilter: {},
  datePickerRange: {
    startTime: '开始时间',
    endTime: '结束时间'
  },
  callPhone: {
    permission: {
      alertTitle: '需要通话权限才能拨打电话,允许吗?',
      title: '需要通话权限才能拨打电话',
      content: '请前往设置开启通话权限'
    },
    callSelect: {
      title: '拨打电话',
      privacyCall: '隐私号外呼',
      call: '直接外呼'
    },
    privacyPhone: {
      callPhone: {
        title: '隐私号拨打',
        type: '虚拟号',
        buttonTitle: '拨打电话',
        currentPhone: '当前工作手机号：',
        edit: '修改'
      },
      loadPhone: {
        title: '工作手机号',
        placeholder: '请输入号码',
        buttonTitle: '生成虚拟号码',
        tips: '为保障通话质量，您的通话可能会被录音'
      },
      consumeView: {
        title: '将消耗一次虚拟号权益，确定吗？',
        content: '虚拟号权益1小时恢复默认',
        btTitle: '30天内不再提示'
      },
      selectCity: {
        tip: '请选择与人才期望城市或招聘需求城市相同的号码拨打，更容易接通哦！',
        select: '选择虚拟号归属地'
      }
    }
  },
  empty: {
    title: '暂无数据'
  },
  upload: {
    uploadButton: {
      title: '上传文件',
      message: {
        title: '最多只能上传',
        title1: '个文件'
      }
    },
    selectPhoto: {
      title: '请选择  ',
      items: {
        camera: '相机',
        album: '相册',
        file: '文件'
      },
      permission: {
        album: {
          title: '需要相机权限',
          content: '请前往设置开启相机权限'
        },
        camera: {
          title: '需要相册权限',
          content: '请前往设置开启相册权限'
        },
        file: {
          title: '需要文件访问权限才能选择文件',
          content: '请前往设置开启文件访问权限'
        }
      },
      error: {
        errorStart1: '最多只能上传',
        errorEnd1: '张图片',
        errorEnd2: '个文件',
        error2: '有文件大小超过10M，或者大小类型不支持，未上传',
        error3: '有文件大小超过10M，未上传',
        error4: '有文件类型不支持，未上传'
      },
      message: {
        loading: '处理中，请稍后...'
      }
    }
  }
};
