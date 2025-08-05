package com.crm.util;
import android.app.ProgressDialog;
import android.content.Context;
import android.os.AsyncTask;
import android.os.PowerManager;
import android.text.TextUtils;
import android.util.Log;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.URL;

public class DownloadTask extends AsyncTask<String,Integer,String> {
  private String filePath;                //目标文件存储的文件
  private String fileName;                //目标文件存储的文件名
  public final static String APK_PATH = "/Myapp/apk/";
  private Context context;
  private PowerManager.WakeLock mWakeLock;
  private ProgressDialog progressDialog;
  public DownloadTask(Context context, ProgressDialog progressDialogs) {
    this.context = context;
    this.progressDialog = progressDialogs;
  }
  //onPreExecute(),在execute(Params... params)方法被调用后立即执行，执行在ui线程，
  // 一般用来在执行后台任务前会UI做一些标记
  @Override
  protected void onPreExecute() {
    super.onPreExecute();
    // take CPU lock to prevent CPU from going off if the user
    // presses the power button during download
    PowerManager pm = (PowerManager) context.getSystemService(Context.POWER_SERVICE);
    mWakeLock = pm.newWakeLock(PowerManager.PARTIAL_WAKE_LOCK,
      getClass().getName());
    mWakeLock.acquire();
    progressDialog.show();

    if (TextUtils.isEmpty(filePath)) filePath = context.getFilesDir()+APK_PATH;
    if (TextUtils.isEmpty(fileName)) fileName = "/new.apk";

  }
  // doInBackground这个方法在onPreExecute()完成后立即执行，
  // 用于执行较为耗时的操作，
  // 此方法接受输入参数
  // 和返回计算结果（返回的计算结果将作为参数在任务完成是传递到onPostExecute(Result result)中），
  // 在执行过程中可以调用publishProgress(Progress... values)来更新进度信息
  //后台任务的代码块
  @Override
  protected String doInBackground(String... url) {
    InputStream input = null;
    OutputStream output = null;
    HttpURLConnection connection = null;
//        if (FileUtils.fileIsExists(filePath+fileName)){
//            FileUtils.installAPK(filePath+fileName,context);
//            return "";
//        }
    try {
      URL urll=new URL(url[0]);
//            LogUtils.d("upgrade","url1:"+urll+"////url:"+url);
      connection = (HttpURLConnection) urll.openConnection();
      // 防止 getContentLength 为-1 的情况
      connection.setRequestProperty("Accept-Encoding","identity");
      connection.connect();
      // expect HTTP 200 OK, so we don't mistakenly save error report
      // instead of the file
      if (connection.getResponseCode() != HttpURLConnection.HTTP_OK) {
        return "Server returned HTTP " + connection.getResponseCode()
          + " " + connection.getResponseMessage();
      }
      // this will be useful to display download percentage
      // might be -1: server did not report the length
      int fileLength = connection.getContentLength();
      // download the file
      input = connection.getInputStream();

      File updateDir = FileUtils.getUpDataAppDir(fileName,context);
      File apkFile = new File(updateDir, fileName);  // 目标文件路径
      Log.e("apkFile", "apkFile: " + apkFile.getAbsolutePath());
      // 检查是否已存在同名目录，如果是则删除
      if (apkFile.exists()) {
        if (apkFile.isDirectory()) {
          // 删除冲突的目录
          if (!FileUtils.deleteDirectory(apkFile)) {
            Log.e("FileUtils", "无法删除同名目录: " + apkFile.getAbsolutePath());
          }
        } else {
          // 如果是文件，删除旧文件（可选）
          if (!apkFile.delete()) {
            Log.e("FileUtils", "无法删除旧文件: " + apkFile.getAbsolutePath());
          }
        }
      }

      // 确保父目录存在
      if (!updateDir.exists()) {
        if (!updateDir.mkdirs()) {
          Log.e("FileUtils", "无法创建目录: " + updateDir.getAbsolutePath());
        }
      }

      output = new FileOutputStream(apkFile);
      byte data[] = new byte[4096];
      long total = 0;
      int count;
      while ((count = input.read(data)) != -1) {
        if (isCancelled()) {
          input.close();
          return null;
        }
        total += count;
        // publishing the progress....
        if (fileLength > 0) // only if total length is known
          //在调用这个方法后，执行onProgressUpdate(Progress... values)，
          //运行在主线程，用来更新pregressbar
          Log.e("fileLengthfileLength",fileLength+"");
        publishProgress((int) (total * 100 / fileLength));
        output.write(data, 0, count);
      }
    }catch (FileNotFoundException e) {
      return e.toString();
    }
    catch (Exception e) {
      return e.toString();
    } finally {
      try {
        if (output != null)
          output.close();
        if (input != null)
          input.close();
      } catch (IOException ignored) {

      }
      if (connection != null)
        connection.disconnect();
    }
    return null;
  }
  //onProgressUpdate(Progress... values),
  // 执行在UI线程，在调用publishProgress(Progress... values)时，此方法被执行。
  @Override
  protected void onProgressUpdate(Integer... progress) {
    super.onProgressUpdate(progress);
    // if we get here, length is known, now set indeterminate to false
    progressDialog.setIndeterminate(false);
    progressDialog.setMax(100);
    progressDialog.setProgress(progress[0]);
  }

  //onPostExecute(Result result),
  // 执行在UI线程，当后台操作结束时，此方法将会被调用。
  @Override
  protected void onPostExecute(String result) {
    mWakeLock.release();
    progressDialog.dismiss();
    if (result != null) {
      Log.e("Download error: ",result);
      return;
    }

    File updateDir = FileUtils.getUpDataAppDir(fileName,context);
    File apkFile = new File(updateDir, fileName);  // 目标文件路径

    FileUtils.installAPK(apkFile.getPath(),context);
  }
}
