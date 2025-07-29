package com.crm;

import androidx.annotation.NonNull;

import com.crm.rnmodule.ReactNativeModule;
import com.facebook.react.ReactPackage;
import com.facebook.react.bridge.NativeModule;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.uimanager.ViewManager;

import java.util.ArrayList;
import java.util.List;

public class ReactNativePackage  implements ReactPackage {
  // 给RN注册view
  @NonNull
  @Override
  public List<ViewManager> createViewManagers(@NonNull ReactApplicationContext reactContext) {
    List<ViewManager> viewModules = new ArrayList<>();;
    return  viewModules;
  }

  // 给RN注册方法
  @Override
  public List<NativeModule> createNativeModules(
    ReactApplicationContext reactContext) {
    List<NativeModule> modules = new ArrayList<>();
    modules.add(new ReactNativeModule(reactContext));
    return modules;
  }
}
