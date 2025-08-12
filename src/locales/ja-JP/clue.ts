export default {
  manage: {
    filter: {
      title: 'データ絞り込み',
      classify: {
        title: 'リード分類'
      },
      belonger: {
        title: '担当者'
      },
      searchUserIds: {
        title: '特定の人物'
      },
      groupCodes: {
        title: '特定の部署'
      },
      lastFollow: {
        title: '最終フォロー日時'
      }
    },
    list: {
      add: 'リード',
      title: 'リード管理',
      filter: '絞り込み',
      listItem: {
        lastFollowTime: '最終フォロー日時',
        name: '担当者名',
        phone: '携帯番号',
        followUpName: '担当者',
        action: {
          follow: 'フォロー',
          task: 'タスク',
          call: '電話'
        }
      }
    },
    edit: {
      title: 'リードを編集'
    },
    add: {
      title: 'リードを追加',
      duplicateResult: '重複チェック結果',
      duplicateModal: {
        type: 'タイプ',
        lastFollow: '最終フォロー',
        belong: '担当者',
        lastFollowContent: '最終フォロー内容'
      },
      isCreateLastFollow: {
        title: '次回フォロータスクを作成'
      },
      followUp: {
        title: 'フォロー担当者',
        componentProps: {
          selectConfig: {
            title: 'フォロー担当者を選択'
          }
        },
        validator: {
          requiredMessage: 'フォロー担当者を選択してください'
        }
      },
      notifyPersons: {
        title: '通知対象者',
        decoratorProps: {
          help: 'タスク作成後、システムメッセージでユーザーに通知されます'
        },
        componentProps: {
          selectConfig: {
            title: '通知対象者を選択'
          }
        }
      }
    },
    detail: {
      title: 'リード詳細',
      tab: {
        follow: 'フォロー履歴',
        detail: '資料詳細',
        task: 'タスク履歴'
      },
      materials: {
        system: {
          title: 'システム情報',
          id: 'システム番号',
          createName: '作成者',
          formerFollowUpName: '前担当者',
          createTime: '作成日時',
          updateTime: '更新日時',
          lastFollowTime: '最終フォロー',
          nextFollowTime: '次回フォロー'
        }
      },
      baseInfo: {
        status: 'リードステータス',
        name: '担当者名',
        phone: '携帯番号',
        roleType: '担当者役割',
        followUpName: 'リード担当者',
        isTransformCustomer: '顧客に変換済み',
        isTransform: 'プラットフォーム共有情報'
      },
      action: {
        follow: '新規フォロー記録',
        task: '新規タスク',
        changeClient: '顧客に変換',
        clueChangeStatus: 'ステータス変更',
        clueGet: 'リードを取得',
        clueTransfer: 'リードを移管',
        clueRelease: 'リードを解放',
        clueCall: '電話をかける',
        clueEdit: 'リードを編集',
        clueDel: 'リードを削除',
        more: 'その他操作'
      },
      actionItem: {
        clueGet: {
          title: 'このリードを取得しますか？',
          content: '取得後{{day}}日以内にフォローがない場合、自動的に公開リードに移動します'
        },
        clueRelease: {
          tiele: '解放確認',
          content: 'このリードを解放してよろしいですか？'
        },
        clueDel: {
          tiele: '削除確認',
          content: 'このリードを削除してよろしいですか？'
        }
      }
    }
  },
  follow: {
    add: {
      title: '新規フォロー',
      companyName: {
        title: '顧客名',
        componentProps: {
          selectConfig: {
            title: '顧客を選択'
          }
        },
        validator: {
          requiredMessage: '顧客を選択してください'
        }
      },
      status: {
        title: 'リードステータス',
        validator: {
          requiredMessage: 'リードステータスを選択してください'
        }
      },
      attachmentVOList: {
        title: '訪問写真',
        decoratorProps: {
          help: 'png、jpg、jpeg形式に対応、最大10MB/枚'
        },
        validator: {
          requiredMessage: 'リードステータスを選択してください'
        }
      },
      isCreateLastFollow: {
        title: '次回フォロータスクを作成'
      },
      followUp: {
        title: 'フォロー担当者',
        componentProps: {
          selectConfig: {
            title: 'フォロー担当者を選択'
          }
        },
        validator: {
          requiredMessage: 'フォロー担当者を選択してください'
        }
      },
      notifyPersons: {
        title: '通知対象者',
        decoratorProps: {
          help: 'タスク作成後、システムメッセージでユーザーに通知されます'
        },
        componentProps: {
          selectConfig: {
            title: '通知対象者を選択'
          }
        }
      }
    },
    list: {
      contacts: '連絡先'
    }
  },
  shareDetail: {
    title: 'プラットフォーム共有情報',
    identityResps: {
      title: '顧客の身分'
    },
    region: {
      title: '所在地'
    }
  },
  task: {
    editTask: 'リードタスクを編集',
    title: '新規タスク',
    bizId: {
      title: '関連業務',
      validator: {
        requiredMessage: '関連業務を選択してください'
      }
    },
    notifyPersons: {
      title: '通知対象者',
      decoratorProps: {
        help: 'タスク作成後、システムメッセージでユーザーに通知されます'
      },
      componentProps: {
        selectConfig: {
          title: '通知対象者を選択'
        }
      }
    },
    followUp: {
      title: 'フォロー担当者',
      componentProps: {
        selectConfig: {
          title: 'フォロー担当者を選択'
        }
      },
      validator: {
        requiredMessage: 'フォロー担当者を選択してください'
      }
    }
  }
};
