import axios from '@/lib/axios'
import qs from 'qs'
// const access_token = localStorage.getItem('tokenPlatForm');

// // 平台access_token
// export function tokeninfo(data) {
//     return axios({
//         method: 'post',
//         // 可在此添加请求头
//         headers: {
//             'Content-Type': 'application/x-www-form-urlencoded',
//             'Authorization': access_token,
//         },
//         url: `${ipConfigPingTai}/sso/oauth2/token`,
//         data:qs.stringify(data)
//     });
// }

//人员列表检索
export function getPersonnel(data) {
    return axios({
        method: 'post',
        url: `${apiConfig}/Scheduling/getPersonnel`,
        data,
    });
}
//人员列表新增
export function savePersonnel(data) {
    return axios({
        method: 'post',
        url: `${apiConfig}/Scheduling/savePersonnel`,
        data,
    });
}
//人员列表删除
export function deleteId(params) {
    return axios({
        method: 'get',
        url: `${apiConfig}/Scheduling/deleteId`,
        params,
    });
}
//值班明细检索
export function getDetails(data) {
    return axios({
        method: 'post',
        url: `${apiConfig}/Arrange/getDetails`,
        data,
    });
}
//节假日设置
export function holidayDate(params) {
    return axios({
        method: 'get',
        url: `${apiConfig}/holidayRecommendation/holidayDate`,
        params,
    });
}
//节假日添加
export function saveHoliday(data) {
    return axios({
        method: 'post',
        url: `${apiConfig}/Holidays/saveHoliday`,
        data,
    });
}
//节假日删除
export function deleteDay(params) {
    return axios({
        method: 'get',
        url: `${apiConfig}/Holidays/deleteDay`,
        params,
    });
}
//值班概览
export function getHistory(data) {
    return axios({
        method: 'post',
        url: `${apiConfig}/holidayRecommendation/getHistory`,
        data,
    });
}
//值班概览-推荐
export function getRecommendation(data) {
    return axios({
        method: 'post',
        url: `${apiConfig}/holidayRecommendation/getRecommendation`,
        data,
    });
}
//值班概览-获取年月日
export function getYears(params) {
    return axios({
        method: 'get',
        url: `${apiConfig}/holidayRecommendation/getYears`,
        params,
    });
}
//值班概览-选择值班人
export function saveArrange(data) {
    return axios({
        method: 'post',
        url: `${apiConfig}/holidayRecommendation/saveArrange`,
        data,
    });
}
//登录
export function authlogin(data) {
    return axios({
        method: 'post',
        url: `${apiConfig}/auth/login`,
        data,
    });
}
//注册
export function authsign(data) {
    return axios({
        method: 'post',
        url: `${apiConfig}/auth/sign`,
        data,
    });
}
// 排班
export function startRecommendation(params) {
    return axios({
        method: 'get',
        url: `${apiConfig}/holidayRecommendation/startRecommendation`,
        params,
    });
}