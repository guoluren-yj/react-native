package com.crm.util;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.Environment;
import android.text.TextUtils;
import android.util.Log;

import java.io.BufferedWriter;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.OutputStreamWriter;
import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.List;

public class FileUtils {
  private static String filePath = null;

  public static void writeToFile(String msg) {
    filePath = Environment.getExternalStorageDirectory().getAbsolutePath() + "/ochRenter/log/";
    String text = msg + "\n";//log日志内容，可以自行定制

    //如果父路径不存在
    File file = new File(filePath);
    if (!file.exists()) {
      file.mkdirs();//创建父路径
    }

    FileOutputStream fos = null;//FileOutputStream会自动调用底层的close()方法，不用关闭
    BufferedWriter bw = null;
    try {
      fos = new FileOutputStream(filePath + "logger.txt", true);//这里的第二个参数代表追加还是覆盖，true为追加，flase为覆盖
      bw = new BufferedWriter(new OutputStreamWriter(fos));
      bw.write(text);

    } catch (FileNotFoundException e) {
      e.printStackTrace();
    } catch (IOException e) {
      e.printStackTrace();
    } finally {
      try {
        if (bw != null) {
          bw.close(); //关闭缓冲流
        }
      } catch (IOException e) {
        e.printStackTrace();
      }
    }
  }

  public static void writeLog(String message) {
//        writeToFile(TimeUtil.dateToStrLong(System.currentTimeMillis(), "yyyy-MM-dd HH:mm:ss") + "====" + message);
  }

  public static List<String> getFilesAllName(String path) {
    File file = new File(path);
    File[] files = file.listFiles();
    if (files == null) {
      return null;
    }
    List<String> s = new ArrayList<>();
    for (int i = 0; i < files.length; i++) {
      s.add(files[i].getAbsolutePath());
    }
    return s;
  }

  /**
   * 获取应用更新目录（用于存储 APK 文件）
   * @param subDir 子目录名（如 "v2.0"），可为空
   * @param context Context 对象
   * @return 目标目录 File 对象
   */
  public static File getUpDataAppDir(String subDir, Context context) {
    // 避免拼接 "UpDataAppnull" 的情况
    String dirName = "UpDataApp" + (subDir == null ? "" : subDir);
    return getDir(dirName, context);
  }
  private static File getDir(String name, Context context) {
    File targetDir;
    if (isSDAvailable()) {
      // 正确：使用应用专属外部存储目录
      File externalDir = context.getExternalFilesDir(null);
      if (externalDir == null) {
        // 回退到内部存储
        targetDir = new File(context.getFilesDir(), name);
      } else {
        targetDir = new File(externalDir, name);
      }
    } else {
      // 存储不可用时使用内部存储
      targetDir = new File(context.getFilesDir(), name);
    }

    // 确保目录存在
    if (!targetDir.exists()) {
      boolean created = targetDir.mkdirs();
      if (!created) {
        Log.e("FileUtils", "目录创建失败: " + targetDir.getAbsolutePath());
      }
    }
    return targetDir;
  }

  /**
   * 判断sd卡是否可用
   *
   * @return
   */
  public static boolean isSDAvailable() {
    String state = Environment.getExternalStorageState();
    return Environment.MEDIA_MOUNTED.equals(state) ||
      Environment.MEDIA_MOUNTED_READ_ONLY.equals(state);
  }

  /**
   * 递归删除目录
   * @param directory 要删除的目录
   * @return 是否删除成功
   */
  public static boolean deleteDirectory(File directory) {
    if (directory.isDirectory()) {
      File[] files = directory.listFiles();
      if (files != null) {
        for (File file : files) {
          if (file.isDirectory()) {
            deleteDirectory(file);
          } else {
            file.delete();
          }
        }
      }
    }
    return directory.delete();
  }

  /**
   * 跳到安装界面
   * @param filePath
   */
  public static   void installAPK(String filePath,Context context) {
    Log.e("安装应用filePath",filePath);
    // 核心是下面几句代码
    try {
      if (context == null || TextUtils.isEmpty(filePath)) {
        return;
      }
      File file = new File(filePath);
      Intent intent = new Intent(Intent.ACTION_VIEW);
      intent.setFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
      String pakName = context.getPackageName();
      //判读版本是否在7.0以上
      if (Build.VERSION.SDK_INT >= 24) {
        Uri apkUri = androidx.core.content.FileProvider.getUriForFile(context, pakName+".fileProvider", file);
        intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
        intent.setDataAndType(apkUri, "application/vnd.android.package-archive");
      } else {
        intent.setDataAndType(Uri.fromFile(file), "application/vnd.android.package-archive");
      }
      context.startActivity(intent);
    } catch (Exception e) {
      Log.e("安装应用程序异常",e.toString());
    }
  }

  //判断文件是否存在
  public static boolean fileIsExists(String strFile)
  {
    try
    {
      File f=new File(strFile);
      if(!f.exists())
      {
        return false;
      }
    }
    catch (Exception e)
    {
      return false;
    }

    return true;
  }

  /** @param sizeType 获取大小的类型1为B、2为KB、3为MB、4为GB
   * @return double值的大小
   */
  public static double getFileOrFilesSize(String filePath,int sizeType){
    File file=new File(filePath);
    long blockSize=0;
    try {
      if(file.isDirectory()){
        blockSize = getFileSizes(file);
      }else{
        blockSize = getFileSize(file);
      }
    } catch (Exception e) {
      e.printStackTrace();
      Log.e("获取文件大小","获取失败!");
    }
    return FormetFileSize(blockSize, sizeType);
  }


  /**
   * 获取指定文件夹
   * @param f
   * @return
   * @throws Exception
   */
  private static long getFileSizes(File f) throws Exception
  {
    long size = 0;
    File flist[] = f.listFiles();
    for (int i = 0; i < flist.length; i++){
      if (flist[i].isDirectory()){
        size = size + getFileSizes(flist[i]);
      }
      else{
        size =size + getFileSize(flist[i]);
      }
    }
    return size;
  }

  /**
   * 获取指定文件大小
   * @param file
   * @return
   * @throws Exception
   */
  private static long getFileSize(File file) throws Exception
  {
    long size = 0;
    if (file.exists()){
      FileInputStream fis = null;
      fis = new FileInputStream(file);
      size = fis.available();
    }
    else{
      file.createNewFile();
      Log.e("获取文件大小","文件不存在!");
    }
    return size;
  }

  /**
   * 转换文件大小,指定转换的类型
   * @param fileS
   * @param sizeType
   * @return
   */
  private static double FormetFileSize(long fileS,int sizeType)
  {
    DecimalFormat df = new DecimalFormat("#.00");
    double fileSizeLong = 0;
    switch (sizeType) {
      case 1:
        fileSizeLong=Double.valueOf(df.format((double) fileS));
        break;
      case 2:
        fileSizeLong=Double.valueOf(df.format((double) fileS / 1024));
        break;
      case 3:
        fileSizeLong=Double.valueOf(df.format((double) fileS / 1048576));
        break;
      case 4:
        fileSizeLong=Double.valueOf(df.format((double) fileS / 1073741824));
        break;
      default:
        break;
    }
    return fileSizeLong;
  }
}
