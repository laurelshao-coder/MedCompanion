const STORAGE_KEY = 'currentUser'
const cloudConfig = require('./config/cloud')
const business = require('./utils/business-data')

App({
  globalData: {
    currentUser: null
  },

  onLaunch() {
    if (!wx.cloud) {
      console.error('\u5f53\u524d\u57fa\u7840\u5e93\u4e0d\u652f\u6301\u4e91\u5f00\u53d1\uff0c\u8bf7\u5347\u7ea7\u5fae\u4fe1\u5f00\u53d1\u8005\u5de5\u5177\u3002')
      return
    }

    const initOptions = {
      traceUser: true
    }

    if (cloudConfig.envId) {
      initOptions.env = cloudConfig.envId
    }

    // 小程序启动时统一初始化云环境，并预热共享业务目录数据。
    wx.cloud.init(initOptions)
    business.ensureCloudSharedCatalogData().catch(() => null)

    // 恢复上次登录态，避免页面重新进入后丢失用户会话。
    const currentUser = wx.getStorageSync(STORAGE_KEY)
    if (currentUser) {
      this.globalData.currentUser = currentUser
    }
  },

  setCurrentUser(user) {
    this.globalData.currentUser = user
    wx.setStorageSync(STORAGE_KEY, user)
  },

  clearCurrentUser() {
    this.globalData.currentUser = null
    wx.removeStorageSync(STORAGE_KEY)
  }
})
