package com.crm.rnmodule;

import android.app.ProgressDialog;
import android.content.Context;
import android.content.DialogInterface;

import com.crm.MainActivity;
import com.crm.util.DownloadTask;
import com.facebook.react.bridge.Promise;
import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import com.facebook.react.bridge.ReadableMap;

public class ReactNativeModule extends ReactContextBaseJavaModule {
  static String TAG  = ReactNativeModule.class.getSimpleName();
  public static  ReactNativeModule reactNativeModule;
  public static Promise currentPromise;
  public ReactNativeModule(ReactApplicationContext reactContext) {
    super(reactContext);
    reactNativeModule = this;
  }

  @Override
  public String getName() {
    return "ReactNativeManager";
  }

  @ReactMethod
  public void checkAppPermission(Promise p) {

    //判断是否是 android 11
    if(!MainActivity.mainActivity.isExternalStorageManager()){
      p.resolve(false);
      MainActivity.mainActivity.requestExternalStorageManager();
      return;
    }

    p.resolve(true);
  }

  // 版本更新
  private  boolean isUpdate = false;
  private ProgressDialog progressDialog1;
  @ReactMethod
  public void showUpdate(ReadableMap data) {

    MainActivity.mainActivity.runOnUiThread(new Runnable() {
      @Override
      public void run() {
        showProgressDialog(data);
      }
    });
  }

  private void  showProgressDialog(ReadableMap data){
    Context context  = MainActivity.mainActivity;
    if (isUpdate ==false && data != null){
      String updateUrl = data.getString("updateUrl");
      String progressTitle = data.getString("progressTitle");

      if (updateUrl != null){

        //相关属性
        if (progressDialog1 ==null){
          progressDialog1 =new ProgressDialog(context);
        }

        progressDialog1.setMessage(progressTitle);
        progressDialog1.setIndeterminate(true);
        progressDialog1.setProgressStyle(ProgressDialog.STYLE_HORIZONTAL);
        progressDialog1.setCancelable(false);//false 空白，返回建都不能点击

        // TODO: 2017/10/11 三种方式实现apk下载
        //第一种 asynctask
        //onProgressUpdate和onPreExecute是运行在UI线程中的，
        // 所以我们应该在这两个方法中更新progress。
        final DownloadTask downloadTask = new DownloadTask(context,progressDialog1);
        //execute 执行一个异步任务，通过这个方法触发异步任务的执行。这个方法要在主线程调用。
        downloadTask.execute(updateUrl);
        progressDialog1.setOnCancelListener(new DialogInterface.OnCancelListener() {
          @Override
          public void onCancel(DialogInterface dialog) {
            downloadTask.cancel(true);
          }
        });
      }

    }
  }
}
