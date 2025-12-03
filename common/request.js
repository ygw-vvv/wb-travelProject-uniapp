/*
 * @Author: 仙人板板你站到 1802607417@qq.com
 * @Date: 2025-10-24 14:37:39
 * @LastEditors: 仙人板板你站到 1802607417@qq.com
 * @LastEditTime: 2025-12-03 14:29:30
 * @FilePath: \im-uniapp\common\request.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import UNI_APP from '@/.env.js'

// 请求队列
let requestList = [];
// 是否正在刷新中
let isRefreshToken = false;

const request = (options) => {
	const header = options.header || {};
	const loginInfo = uni.getStorageSync("loginInfo");
	const cityCode = uni.getStorageSync("cityCode");
	if (cityCode) {
		header["City-Code"] = cityCode;
	}

	if (loginInfo) {
		header.accessToken = loginInfo.accessToken;
	}
	
	// 移除自动显示loading的逻辑，改为由使用页面手动控制
	
	return new Promise(function (resolve, reject) {
		uni.request({
			url: UNI_APP.BASE_URL + options.url,
			method: options.method || 'GET',
			header: header,
			data: options.data || {},
			timeout: options.timeout || 10000,
			async success(res) {
				// 移除自动隐藏loading的逻辑，改为由使用页面手动控制
				
				if (res.data.code == 200) {
					return resolve(res.data.data || res.data)
				} else if (res.data.code == 400) {
					getApp().$vm.exit();
				} else if (res.data.code == 401) {
					console.log("token失效，尝试重新获取")
					if (isRefreshToken) {
						// 正在刷新token,把其他请求存起来
						requestList.push(() => {
							resolve(request(options))
						})
						return;
					}
					isRefreshToken = true;
					// 发送请求, 进行刷新token操作, 获取新的token
					const res = await reqRefreshToken(loginInfo);
					if (!res || res.data.code != 200) {
						requestList = [];
						isRefreshToken = false;
						console.log("刷新token失败")
						getApp().$vm.exit();
						return;
					}
					let newInfo = res.data.data;
					uni.setStorageSync("loginInfo", newInfo);
					requestList.forEach(cb => cb());
					requestList = [];
					isRefreshToken = false;
					// 重新发送刚才的请求
					return resolve(request(options))

				} else {
					uni.showToast({
						icon: "none",
						title: res.data.msg,
						duration: 1500
					})
					return reject(res.data)
				}
			},
			fail(error) {
			// 移除自动隐藏loading的逻辑，改为由使用页面手动控制
			
			uni.showToast({
				title: "网络似乎有点不给力哟",
				icon: "none",
				duration: 1500
			})
			return reject(error)
		}
		});
	});
}


const reqRefreshToken = (loginInfo) => {
	return new Promise(function (resolve, reject) {
		uni.request({
			method: 'PUT',
			url: UNI_APP.BASE_URL + '/refreshToken',
			header: {
				refreshToken: loginInfo.refreshToken
			},
			success: (res) => {
				resolve(res);
			},
			fail: (res) => {
				reject(res);
			}
		});
	});
}

export default request;