package com.crm;

import static com.facebook.react.defaults.DefaultNewArchitectureEntryPoint.getFabricEnabled;

import android.content.pm.ActivityInfo;
import android.content.pm.PackageManager;
import android.os.Build;
import android.os.Bundle;

import androidx.core.content.ContextCompat;

import com.crm.util.ExternalStorageUtils;
import com.facebook.react.ReactActivity;
import com.facebook.react.ReactActivityDelegate;
import com.facebook.react.defaults.DefaultReactActivityDelegate;

import expo.modules.ReactActivityDelegateWrapper;

public class MainActivity extends ReactActivity {
  public static  MainActivity mainActivity;

  @Override
  protected void onCreate(Bundle savedInstanceState) {
    super.onCreate(null);

    // 禁止横屏切换
    setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_PORTRAIT);

    mainActivity = this;

  }

  @Override
  protected String getMainComponentName() {
    return "crm";
  }

  @Override
  protected ReactActivityDelegate createReactActivityDelegate() {
    return new ReactActivityDelegateWrapper(
      this,
      BuildConfig.IS_NEW_ARCHITECTURE_ENABLED,
      new DefaultReactActivityDelegate(
        this,
        getMainComponentName(),
        getFabricEnabled()
      )
    );
  }

  // 因sdk 升级到 android 11 也就是 compileSdkVersion 30 需要单独 适配 MANAGE_EXTERNAL_STORAGE
  public  boolean isExternalStorageManager(){
    return  ExternalStorageUtils.isExternalStorageManager();
  }

  public void requestExternalStorageManager(){
    ExternalStorageUtils.requestExternalStorageManager(this);
  }
}
