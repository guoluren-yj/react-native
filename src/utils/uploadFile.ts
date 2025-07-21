import { SERVICE_UPLOAD_DOMAIN } from '@/constants/application';

import { StorageKeys, getStorage } from './storage';

type File = {
  filePath: string;
  name: string;
  url: string;
};

/** 通用上传文件 */
export const uploadFile = async (
  filePath: string,
  name: string
): Promise<(API.ApiResponse<File> & { flag: string }) | null> => {
  return new Promise(async (resolve) => {
    const formData = new FormData();
    formData.append('appName', 'file');
    formData.append('file', {
      uri: filePath,
      name: name,
      type: 'multipart/form-data'
    });
    const token = await getStorage(StorageKeys.Token);
    const url = `${SERVICE_UPLOAD_DOMAIN}/filemanager/upload`;
    fetch(url, {
      method: 'POST',
      body: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization:
          token ??
          '209157.eyJhbGciOiJIUzI1NiJ9.eyJhcHBpZCI6IjEzMDAxIiwiZXhwIjoxNzU0MTgzMjUzLCJ1c2VyaWQiOiIyMDkxNTcifQ.gq6mnUeB7WqBaR405ImjSEyOw2EUtLR6ijI70owrvDo',
        Mscid: '288572' // 受接口限制，需固定cid
      }
    })
      .then((response) => {
        return response.json();
      })
      .then((res: any) => {
        console.log(res, 'uploadFileSuccess');
        resolve(res?.data);
      })
      .catch((err: any) => {
        console.log(err, 'uploadFileErr');
        resolve(null);
      });
  });
  //   const token = getStorage(StorageKeys.Token);
  //   const url = `${process.env.TARO_APP_UPLOAD_API}/filemanager/upload`;
  //   console.log(url, 'urlurlurl');
  //   console.log(filePath, 'filePathfilePathfilePath');
  //   Taro.uploadFile({
  //     url,
  //     filePath: filePath,
  //     name: 'file',
  //     header: {
  //       Authorization:
  //         token ||
  //         '209157.eyJhbGciOiJIUzI1NiJ9.eyJhcHBpZCI6IjEzMDAxIiwiZXhwIjoxNzU0MTgzMjUzLCJ1c2VyaWQiOiIyMDkxNTcifQ.gq6mnUeB7WqBaR405ImjSEyOw2EUtLR6ijI70owrvDo',
  //       Mscid: '288572' // 受接口限制，需固定cid
  //     },
  //     formData: {
  //       name: 'file'
  //     },
  //     success: (res: any) => {
  //       const res111 = res?.data;
  //       console.log(res, 'uploadFileSuccessresresres');
  //       console.log(res111, 'uploadFileSuccess');
  //       resolve(res?.data ? { ...JSON.parse(res.data), flag } : null);
  //     },
  //     fail: (err: any) => {
  //       console.log(err, 'uploadFileErr');
  //       resolve(null);
  //     }
  //   });
  // });
};
