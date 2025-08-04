import { title } from 'process';

export default {
  manage: {
    filter: {
      title: '数据筛选',
      classify: {
        title: '线索分类'
      },
      belonger: {
        title: '归属人员'
      },
      searchUserIds: {
        title: '指定人员'
      },
      groupCodes: {
        title: '指定部门'
      },
      lastFollow: {
        title: '最后跟进时间'
      }
    },
    list: {
      add: '线索',
      title: '线索',
      filter: '筛选',
      listItem: {
        lastFollowTime: '最后跟进时间',
        name: '联系人姓名',
        phone: '手机号码',
        followUpName: '归属',
        action: {
          follow: '跟进',
          task: '任务',
          call: '电话'
        }
      }
    },
    edit: {
      title: '编辑线索'
    },
    add: {
      title: '添加线索',
      duplicateResult: '查重结果',
      duplicateModal: {
        type: '类型',
        lastFollow: '最后跟进',
        belong: '归属',
        lastFollowContent: '最后跟进内容'
      },
      isCreateLastFollow: {
        title: '创建下次跟进任务'
      },
      followUp: {
        title: '跟进人员',
        componentProps: {
          selectConfig: {
            title: '选择跟进人员'
          }
        },
        validator: {
          requiredMessage: '请选择跟进人员'
        }
      },
      notifyPersons: {
        title: '通知人员',
        decoratorProps: {
          help: '任务创建成功后将以系统消息通知用户'
        },
        componentProps: {
          selectConfig: {
            title: '选择通知人员'
          }
        }
      }
    },
    detail: {
      title: '线索详情',
      tab: {
        follow: '跟进记录',
        detail: '资料详情',
        task: '任务记录'
      },
      materials: {
        system: {
          title: '系统信息',
          id: '系统编号',
          createName: '创建人员',
          formerFollowUpName: '前归属人',
          createTime: '创建时间',
          updateTime: '更新时间',
          lastFollowTime: '最后跟进',
          nextFollowTime: '下次跟进'
        }
      },
      baseInfo: {
        status: '线索状态',
        name: '联系人姓名',
        phone: '手机号码',
        roleType: '联系人角色',
        followUpName: '线索归属',
        isTransformCustomer: '已转客户',
        isTransform: '平台共享信息'
      },
      action: {
        follow: '写新跟进',
        task: '新建任务',
        changeClient: '转为客户',
        clueChangeStatus: '变更状态',
        clueGet: '领取线索',
        clueTransfer: '转移线索',
        clueRelease: '释放线索',
        clueCall: '拨打电话',
        clueEdit: '编辑线索',
        clueDel: '删除线索',
        more: '更多操作'
      },
      actionItem: {
        clueGet: {
          title: '是否确认领取该线索？',
          content: '领取后{{day}}天后未跟进，线索将自动转为公共线索'
        },
        clueRelease: {
          tiele: '释放确认',
          content: '确定要释放该条线索吗？'
        },
        clueDel: {
          tiele: '删除确认',
          content: '确定要删除该条线索吗？'
        }
      }
    }
  },
  follow: {
    add: {
      title: '新建跟进',
      companyName: {
        title: '客户名称',
        componentProps: {
          selectConfig: {
            title: '选择客户'
          }
        },
        validator: {
          requiredMessage: '请选择客户'
        }
      },
      status: {
        title: '客户名称',
        validator: {
          requiredMessage: '请选择线索状态'
        }
      },
      attachmentVOList: {
        title: '拜访照片',
        decoratorProps: {
          help: '支持png、jpg、jpeg，每张最大10M'
        },
        validator: {
          requiredMessage: '请选择线索状态'
        }
      },
      isCreateLastFollow: {
        title: '创建下次跟进任务'
      },
      followUp: {
        title: '跟进人员',
        componentProps: {
          selectConfig: {
            title: '选择跟进人员'
          }
        },
        validator: {
          requiredMessage: '请选择跟进人员'
        }
      },
      notifyPersons: {
        title: '通知人员',
        decoratorProps: {
          help: '任务创建成功后将以系统消息通知用户'
        },
        componentProps: {
          selectConfig: {
            title: '选择通知人员'
          }
        }
      }
    },
    list: {
      contacts: '联系人'
    }
  },
  shareDetail: {
    title: '平台共享信息',
    identityResps: {
      title: '客户身份'
    },
    region: {
      title: '所在地区'
    }
  },
  task: {
    editTask: '编辑线索任务',
    title: '新建任务',
    bizId: {
      title: '关联业务',
      validator: {
        requiredMessage: '请选择关联业务'
      }
    },
    notifyPersons: {
      title: '通知人员',
      decoratorProps: {
        help: '任务创建成功后将以系统消息通知用户'
      },
      componentProps: {
        selectConfig: {
          title: '选择通知人员'
        }
      }
    },
    followUp: {
      title: '跟进人员',
      componentProps: {
        selectConfig: {
          title: '选择跟进人员'
        }
      },
      validator: {
        requiredMessage: '请选择跟进人员'
      }
    }
  }
};
