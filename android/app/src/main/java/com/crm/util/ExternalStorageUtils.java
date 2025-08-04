package com.crm.util;

import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.provider.Settings;

public class ExternalStorageUtils {
// 此类需要添加以下权限
//    <!--判断HarmonyOS 3.0适配的是Android 11以上版本-->
//    <uses-permission android:name="android.permission.MANAGE_EXTERNAL_STORAGE" />

  // 因sdk 升级到 android 11 也就是compileSdkVersion,targetSdkVersion为30 需要单独 适配 MANAGE_EXTERNAL_STORAGE
  public static boolean isExternalStorageManager(){
    if(Build.VERSION.SDK_INT >= Build.VERSION_CODES.R){
      return Environment.isExternalStorageManager();
    }
    return  true;
  }

  public static void requestExternalStorageManager(Context context){

    if(Build.VERSION.SDK_INT >= Build.VERSION_CODES.R){
      try {
        Intent intent = new Intent(Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION);
        intent.addCategory("android.intent.category.DEFAULT");
        intent.setData(Uri.parse(String.format("package:%s",context.getPackageName())));
        context.startActivity(intent );
      } catch (Exception e) {
        Intent intent = new Intent();
        intent.setAction(Settings.ACTION_MANAGE_ALL_FILES_ACCESS_PERMISSION);
        context.startActivity(intent);
      }
    }

  }
}
