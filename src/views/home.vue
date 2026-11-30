<template>
  <div class="warpHome" v-loading="loadingPb" element-loading-text="正在排班中...">
    <div class="warpBoxhome">
      <!-- 标题 -->
      <div class="biaoti">
        <i class="el-icon-date"></i>计算所中层人员值班情况
        <div class="zhuangtai">
          <span
            v-if="!(username && username != null && username != undefined)"
            @click="loginFun"
            >未登录</span
          >
          <el-popconfirm v-else title="您确定要退出登录吗？" @confirm="tcLogin">
            <span slot="reference">用户名：{{ username }}</span>
          </el-popconfirm>
          <el-button style="margin-left: 10px" type="primary" @click="paibanBtn"
            >排班</el-button
          >
        </div>
      </div>
      <!-- 切换按钮 -->
      <div class="btnWarp">
        <div
          :class="seleBtn == i ? 'btnBox seleBtn' : 'btnBox'"
          v-for="(item, i) in btnVal"
          :key="i"
          @click="qhBtnFun(i)"
        >
          {{ item }}
        </div>
      </div>
      <!-- 内容 -->
      <div class="contentWarp">
        <zbgl :loadingPb='loadingPb' v-if="seleBtn == 0" />
        <zbmx v-if="seleBtn == 1" />
        <zbry v-if="seleBtn == 2" />
        <jjrsz v-if="seleBtn == 3" />
      </div>
    </div>
    <!-- 登录 -->
    <el-dialog
      title="登录/注册"
      :visible.sync="dialogFormVisibleLogin"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      custom-class="peopleTable"
      width="30%"
    >
      <login @closeLoginDialog="closeLoginDialog" />
    </el-dialog>
  </div>
</template>

<script>
import zbgl from "./page1.vue";
import zbmx from "./page2.vue";
import zbry from "./page3.vue";
import jjrsz from "./page4.vue";
import login from "./login.vue";
import { startRecommendation } from "../api/index";
export default {
  components: { zbgl, zbmx, zbry, jjrsz, login },
  data() {
    return {
      btnVal: ["值班概览", "值班明细", "值班人员", "节假日设置"],
      seleBtn: 0,
      username: "",
      dialogFormVisibleLogin: false,
      loadingPb: false,
    };
  },
  watch: {
    "$store.state.username": {
      handler: function (newVal, oldVal) {
        this.username = newVal;
      },
    },
  },
  mounted() {
    this.username = sessionStorage.getItem("username");
  },
  methods: {
    qhBtnFun(val) {
      this.seleBtn = val;
    },
    loginFun() {
      this.dialogFormVisibleLogin = true;
    },
    closeLoginDialog() {
      this.dialogFormVisibleLogin = false;
    },
    tcLogin() {
      sessionStorage.clear();
      this.$store.state.username = "";
    },
    paibanBtn() {
      this.loadingPb = true;
      let token = sessionStorage.getItem("token");
      if (token && token != null && token != undefined) {
        startRecommendation().then((res) => {
          // console.log(res, "选择");
          if (res.data.status == 0) {
            this.$message.success(res.data.object);
          } else {
            this.$message.error(res.data.object);
          }
          this.loadingPb = false;
        }).catch(() => {
          this.loadingPb = false;
        })
      } else {
        this.dialogFormVisibleLogin = true;
        this.loadingPb = false;
      }
    },
  },
};
</script>

<style scoped lang="scss">
.warpHome {
  width: 100%;
  height: 100%;
  .warpBoxhome {
    width: 95%;
    height: 100%;
    margin: 0 auto;
    .biaoti {
      padding: 10px 0;
      text-align: center;
      .el-icon-date {
        font-size: 50px;
      }
      font-size: 50px;
      .zhuangtai {
        display: inline-block;
        position: absolute;
        right: 20px;
        top: 30px;
        span {
          background-color: #ccc;
          padding: 10px;
          font-weight: bold;
          font-size: 20px;
          cursor: pointer;
        }
      }
    }
    .btnWarp {
      width: 80%;
      margin: 0 auto;
      display: flex;
      justify-content: space-evenly;
      .btnBox {
        border: 2px solid #ccc;
        width: 14%;
        line-height: 60px;
        font-size: 24px;
        text-align: center;
        border-radius: 10px;
        cursor: pointer;
      }
      .btnBox:hover,
      .seleBtn {
        background-color: rgb(236, 245, 255);
        border-color: rgb(198, 226, 255);
        color: rgb(64, 158, 255);
      }
    }
    .contentWarp {
      width: 100%;
      height: calc(100% - 170px);
      padding: 10px 0 0 0;
    }
  }
}
</style>