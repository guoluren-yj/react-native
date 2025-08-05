import { getMessageCategory } from '@/pages/home/list/model';
import Taro from '@tarojs/taro';

import { SERVICE_WSS_DOMAIN } from '@/constants/application';
import { getCid, getToken } from '@/utils/auth';

let isSocketClose = false; // 是否关闭socket
let reconnectCount = 0; // 重连次数
let heartbeatInterval: any = null; // 心跳定时器
let socketTask: any = null; // websocket对象

let againTimer = null as any; //断线重连定时器
let getUrl = null as any;

const reconnect = () => {
  // 如果重连超过100次，则放弃重连
  if (reconnectCount >= 100) {
    return;
  }
  reconnectCount += 1;
  console.info('进入断线重连 ====>', isSocketClose, reconnectCount);
  clearInterval(againTimer); //断线重连定时器
  clearInterval(heartbeatInterval);
  socketTask && socketTask?.close(); // 确保已经关闭后再重新打开
  socketTask = null;
  // 连接  重新调用创建websocet方法
  againTimer = setInterval(() => {
    console.info('在重新连接中...');
    openWs(getUrl);
  }, 1000 * 4);
};

//监测链接，若是断开就重连
function checkWs() {
  //心跳重连
  if ([2, 3].includes(socketTask.readyState)) {
    //closing 或 closed
    console.info('心跳重连...');
    socketTask?.close && socketTask?.close();
    socketTask = null;
    openWs(getUrl);
    return;
  }
  reconnectCount = 0;
  socketTask.send({
    data: JSON.stringify({ type: 1 })
  });
}

const stop = (openWsFn?: any) => {
  try {
    isSocketClose = true;
    clearInterval(heartbeatInterval);
    clearInterval(againTimer); //断线重连定时器
    socketTask?.close && socketTask?.close(); // 确保已经关闭后再重新打开
    socketTask = null;
    openWsFn?.();
    console.info('关闭Socket');
  } catch (error) {
    console.log(error, '关闭Socket报错');
  }
};

//socket建立和监听
const openWs = (fn: Function) => {
  //建立socketSocket和监听ws代码
  getUrl = fn;
  Taro.connectSocket({
    url: getUrl(),
    success(data: any) {
      console.info('websocket连接成功');
      clearInterval(againTimer); //断线重连定时器
    },
    fail: (err) => {
      console.info('连接报错', err);
    }
  }).then((task: any) => {
    socketTask = task;
    // 连接打开
    socketTask?.onOpen((res: any) => {
      clearInterval(againTimer); //断线重连定时器
      heartbeatInterval && clearInterval(heartbeatInterval);
      // 发送心跳
      heartbeatInterval = setInterval(() => {
        checkWs();
      }, 1000 * 29);
    });

    // 监听连接失败
    socketTask?.onError((err: any) => {
      console.info('WebSocket连接打开失败，请检查', err);
      //停止发送心跳
      clearInterval(heartbeatInterval);
      //如果不是人为关闭的话，进行重连
      if (!isSocketClose) {
        reconnect();
      }
    });

    // 监听连接关闭
    socketTask?.onClose((e: any) => {
      console.info('WebSocket连接关闭 ====>', e);
      // clearInterval(heartbeatInterval)
      // 如果token过期了，则不进行重连
      if (e.code === 4001 || e.code === 4000) {
        return;
      }
      if (!isSocketClose) {
        reconnect();
      }
    });

    // 监听收到信息
    socketTask?.onMessage((res: any) => {
      let serverData = res.data ? JSON.parse(res.data) : {};
      // console.log('onMessage', serverData);
      //与后端规定好返回值分别代表什么，写业务逻辑
      // type=8 场景触发推送 type=9 场景消息已读未读状态发生改变
      if (serverData.type === 8 || serverData.type === 9) {
        Taro.eventCenter.trigger('MessageEvent', { data: serverData.type });
        getMessageCategory();
      }
    });
  });
};

/** 获取ws连接 */
export const getWSStr = (cid?: string, token?: string) => {
  return `${SERVICE_WSS_DOMAIN}/ws/message/connect?cid=${cid || getCid()}&token=${token || getToken()}`;
};

export { stop, openWs, socketTask };
