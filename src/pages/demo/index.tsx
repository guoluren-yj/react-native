import { useRef, useEffect, useState, useMemo } from "react";
import { View, Text } from "@tarojs/components";
import {
  Button,
  Form,
  Input,
  Picker,
  Provider,
  Radio,
  Flex as Row,
  Switch,
  List,
  DatePicker,
} from "@ant-design/react-native";
import { useTranslation } from "react-i18next";
import { changeLanguage } from "@/src/utils/i18n";
// 引用taro
import Taro from "@tarojs/taro";
import enUS from "@ant-design/react-native/lib/locale-provider/en_US";
import esES from "@ant-design/react-native/lib/locale-provider/es_ES";
import faIR from "@ant-design/react-native/lib/locale-provider/fa_IR";
import koKR from "@ant-design/react-native/lib/locale-provider/ko_KR";
import ptBR from "@ant-design/react-native/lib/locale-provider/pt_BR";
import ruRU from "@ant-design/react-native/lib/locale-provider/ru_RU";
import svSE from "@ant-design/react-native/lib/locale-provider/sv_SE";
import zhCN from "@ant-design/react-native/lib/locale-provider/zh_CN";

// 时间管理
import "@/src/utils/date-util";

const Col = Row.Item;

export default () => {
  const [form] = Form.useForm();
  const { t } = useTranslation();

  const [locale, setLocale] = useState("中国");

  const languages: Array<any> = [
    {
      value: "中国",
      label: "中国",
      language: zhCN,
    },
    {
      value: "English",
      label: "English",
      language: enUS,
    },
    {
      value: "Русский",
      label: "Русский",
      language: ruRU,
    },
    {
      value: "Español",
      label: "Español",
      language: esES,
    },
    {
      value: "Português - BR",
      label: "Português - BR",
      language: ptBR,
    },
    {
      value: "Sverige",
      label: "Sverige",
      language: svSE,
    },
    {
      value: "Persian",
      label: "Persian",
      language: faIR,
    },
    {
      value: "한국",
      label: "한국",
      language: koKR,
    },
  ];

  useEffect(() => {
    console.log("改之前的语言", t("text.a"));
  }, []);

  const onSubmit = () => {
    form.submit();
  };

  const onFinish = (values: any) => {
    console.log("Success:", values);
  };

  const onFinishFailed = (errorInfo: any) => {
    changeLanguage("en");
    setTimeout(() => {
      console.log("改之后的语言", t("text.a"));
    });
    console.log("Failed:", errorInfo);
  };

  const onReset = () => {
    form.resetFields();
    changeLanguage("zh");
    setTimeout(() => {
      console.log("改之后的语言", t("text.a"));
    });
  };

  const currentLocale = useMemo(() => {
    const selectedLanguage = languages.find((lang) => lang.value === locale);
    return selectedLanguage ? selectedLanguage.language : zhCN;
  }, [locale]);

  return (
    <Provider locale={currentLocale}>
      <Picker
        data={languages}
        onChange={(val: any) => {
          console.log(val[0]);
          setLocale(val[0]);
        }}
        cols={1}
        value={[locale]}
      >
        <List.Item>Choose language</List.Item>
      </Picker>
      <DatePicker >
        <List.Item>DatePicker</List.Item>
      </DatePicker>
      <Form
        name="basic"
        form={form}
        onFinish={onFinish}
        onFinishFailed={onFinishFailed}
        initialValues={{
          doorNumber: "",
          username: "",
          phoneNumber: "",
          isDefault: false,
        }}
      >
        <Form.Item label={t("text")} name="username">
          <Input placeholder="请输入收货人姓名" textAlign="right" />
        </Form.Item>
        <Form.Item
          label="性别"
          name="gender"
          wrapperStyle={{ alignItems: "flex-end" }}
        >
          <Radio.Group>
            <Row>
              <Radio value={1}>先生</Radio>
              <Radio value={2}>女士</Radio>
            </Row>
          </Radio.Group>
        </Form.Item>
        <Form.Item
          label="手机号"
          name="phoneNumber"
          validateDebounce={500}
          rules={[{ pattern: /^1[3456789]\d{9}$/ }, { required: true }]}
        >
          <Input type="number" placeholder="请输入手机号" textAlign="right" />
        </Form.Item>

        <Form.Item
          label="设为默认"
          name="isDefault"
          valuePropName="checked"
          wrapperStyle={{ alignItems: "flex-end" }}
        >
          <Switch />
        </Form.Item>

        <Form.Item>
          <Row>
            <Col style={{ marginRight: 10 }}>
              <Button onPress={() => onReset()}>重置</Button>
            </Col>
            <Col>
              <Button type="primary" onPress={onSubmit}>
                保存
              </Button>
            </Col>
          </Row>
        </Form.Item>
      </Form>
    </Provider>
  );
};
