export default {
  manage: {
    filter: {
      title: 'Data Screening',
      classify: {
        title: 'Clue Classification'
      },
      belonger: {
        title: 'Belonger'
      },
      searchUserIds: {
        title: 'Designated Personnel'
      },
      groupCodes: {
        title: 'Designated Department'
      },
      lastFollow: {
        title: 'Final Follow-up Time'
      }
    },
    list: {
      add: 'Clue management',
      title: 'Clue',
      filter: 'Filter',
      listItem: {
        lastFollowTime: 'Final Follow-up Time',
        name: 'Contact Name',
        phone: 'Phone Number',
        followUpName: 'Belonger',
        action: {
          follow: 'Follow',
          task: 'Task',
          call: 'Phone Call'
        }
      }
    },
    edit: {
      title: 'Edit Clue'
    },
    add: {
      title: 'Add Clue',
      duplicateResult: 'Duplicate Result',
      duplicateModal: {
        type: 'Type',
        lastFollow: 'Last Follow-up',
        belong: 'Belonger',
        lastFollowContent: 'Last Follow-up Content'
      },
      isCreateLastFollow: {
        title: 'Create Next Follow-up Task'
      },
      followUp: {
        title: 'Follow-up Person',
        componentProps: {
          selectConfig: {
            title: 'Select Follow-up Person'
          }
        },
        validator: {
          requiredMessage: 'Please select follow-up person'
        }
      },
      notifyPersons: {
        title: 'Notified Persons',
        decoratorProps: {
          help: 'After task creation, system will notify the user'
        },
        componentProps: {
          selectConfig: {
            title: 'Select The Notification Personnel'
          }
        }
      }
    },
    detail: {
      title: 'Clue Detail',
      tab: {
        follow: 'Follow-up Records',
        detail: 'Detail Info',
        task: 'Task Records'
      },
      materials: {
        system: {
          title: 'System Info',
          id: 'System ID',
          createName: 'Created By',
          formerFollowUpName: 'Previous Belonger',
          createTime: 'Created At',
          updateTime: 'Updated At',
          lastFollowTime: 'Last Follow-up',
          nextFollowTime: 'Next Follow-up'
        }
      },
      baseInfo: {
        status: 'Clue Status',
        name: 'Contact Name',
        phone: 'Phone Number',
        roleType: 'Contact Role',
        followUpName: 'Clue Belonger',
        isTransformCustomer: 'Converted to Customer',
        isTransform: 'Shared Info'
      },
      action: {
        follow: 'Write New Follow-up',
        task: 'New Task',
        changeClient: 'Convert to Customer',
        clueChangeStatus: 'Change Status',
        clueGet: 'Get Clue',
        clueTransfer: 'Transfer Clue',
        clueRelease: 'Release Clue',
        clueCall: 'Call Phone',
        clueEdit: 'Edit Clue',
        clueDel: 'Delete Clue',
        more: 'More Actions'
      },
      actionItem: {
        clueGet: {
          title: 'Confirm to get this clue?',
          content: 'If not followed in {{day}} days, the clue will be public'
        },
        clueRelease: {
          tiele: 'Confirm Release',
          content: 'Are you sure to release this clue?'
        },
        clueDel: {
          tiele: 'Confirm Delete',
          content: 'Are you sure to delete this clue?'
        }
      }
    }
  },
  follow: {
    add: {
      title: 'New Follow-up',
      companyName: {
        title: 'Customer Name',
        componentProps: {
          selectConfig: {
            title: 'Select Customer'
          }
        },
        validator: {
          requiredMessage: 'Please select customer'
        }
      },
      status: {
        title: 'Customer Name',
        validator: {
          requiredMessage: 'Please select clue status'
        }
      },
      attachmentVOList: {
        title: 'Visit Photos',
        decoratorProps: {
          help: 'Support png, jpg, jpeg, max 10MB each'
        },
        validator: {
          requiredMessage: 'Please select clue status'
        }
      },
      isCreateLastFollow: {
        title: 'Create Next Follow-up Task'
      },
      followUp: {
        title: 'Follow-up Person',
        componentProps: {
          selectConfig: {
            title: 'Select Follow-up Person'
          }
        },
        validator: {
          requiredMessage: 'Please select follow-up person'
        }
      },
      notifyPersons: {
        title: 'Notified Persons',
        decoratorProps: {
          help: 'After task creation, system will notify the user'
        },
        componentProps: {
          selectConfig: {
            title: 'Select Follow-up Person'
          }
        }
      }
    },
    list: {
      contacts: 'Contact'
    }
  },
  shareDetail: {
    title: 'Shared Info',
    identityResps: {
      title: 'Customer Identity'
    },
    region: {
      title: 'Region'
    }
  },
  task: {
    editTask: 'Edit Clue Task',
    title: 'New Task',
    bizId: {
      title: 'Related Business',
      validator: {
        requiredMessage: 'Please select related business'
      }
    },
    notifyPersons: {
      title: 'Notified Persons',
      decoratorProps: {
        help: 'After task creation, system will notify the user'
      },
      componentProps: {
        selectConfig: {
          title: 'Select Follow-up Person'
        }
      }
    },
    followUp: {
      title: 'Follow-up personnel',
      componentProps: {
        selectConfig: {
          title: 'Select Follow-up Person'
        }
      },
      validator: {
        requiredMessage: 'Please select follow-up person'
      }
    }
  }
};
