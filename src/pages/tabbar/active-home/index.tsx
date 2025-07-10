// 新建一个函数组件
import React, { useMemo, useState } from "react";
import { View, Text } from "@tarojs/components";
import { Button } from "@ant-design/react-native";
import Taro from "@tarojs/taro";
import { useTranslation } from "react-i18next";

const home = () => {
  const { t } = useTranslation();
  return (
    <View>
      <Button
        onPress={() => {
          console.log(t("text.a"));
        }}
      >
        点击
      </Button>
    </View>
  );
};

export default home;
