// 新建一个函数组件
import { Text, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import React from 'react';

const home = () => {
  return (
    <View style={{ flex: 1, padding: 12 }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
        <Text style={{ color: '#888', fontSize: 14 }}>共3923条</Text>
        <View style={{ flex: 1 }} />
        <Text style={{ color: '#222', fontSize: 14 }}>客户</Text>
      </View>
      {[1, 2, 3].map((_, idx) => (
        <View
          key={idx}
          style={{
            backgroundColor: '#fff',
            borderRadius: 10,
            padding: 16,
            marginBottom: 12
          }}
        >
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Text style={{ fontWeight: 'bold', fontSize: 16, color: '#222', flex: 1 }}>上海术语科技有限公司</Text>
            <Text style={{ color: '#ff9900', fontSize: 12, marginRight: 8 }}>了解产品</Text>
            <Text style={{ color: '#1ecb90', fontSize: 14 }}>已启动</Text>
          </View>
          <View style={{ flexDirection: 'row', marginBottom: 4 }}>
            <Text style={{ color: '#888', fontSize: 13, marginRight: 16 }}>最后跟进：2019.08.25</Text>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
            <Text style={{ color: '#888', fontSize: 13 }}>客户星级：</Text>
            {[1, 2, 3, 4, 5].map((i) => (
              <Text
                key={i}
                style={{
                  color: i <= 3 ? '#ffb400' : '#e5e5e5',
                  fontSize: 16,
                  marginRight: 2
                }}
              >
                ★
              </Text>
            ))}
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <Text style={{ color: '#888', fontSize: 13 }}>归属：</Text>
            <Text style={{ color: '#222', fontSize: 13 }}>张思德</Text>
          </View>
          <View style={{ flexDirection: 'row', marginTop: 8 }}>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 24 }}>
              <Text style={{ fontSize: 18, color: '#888', marginRight: 4 }}>✏️</Text>
              <Text style={{ color: '#222', fontSize: 14 }}>跟进</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center', marginRight: 24 }}>
              <Text style={{ fontSize: 18, color: '#888', marginRight: 4 }}>📅</Text>
              <Text style={{ color: '#222', fontSize: 14 }}>任务</Text>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 18, color: '#888', marginRight: 4 }}>📞</Text>
              <Text style={{ color: '#222', fontSize: 14 }}>电话</Text>
            </View>
          </View>
        </View>
      ))}
      <View style={{ position: 'absolute', right: 24, bottom: 32 }}>
        <View
          style={{
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: '#217aff',
            justifyContent: 'center',
            alignItems: 'center'
          }}
        >
          <Text style={{ color: '#fff', fontSize: 36, lineHeight: 40 }}>+</Text>
        </View>
      </View>
    </View>
  );
};

export default home;
