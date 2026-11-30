<template>
  <div class="warpBox" v-loading="loadingJjr">
    <div class="left">
      <div class="top">
        <div class="title">
          <i class="el-icon-date"></i>{{ jjrapList[0].year }}年
        </div>
        <div class="jieriWarp">
          <div
            :class="leftSeleNow == idx ? 'jieri seleJierl' : 'jieri'"
            v-for="(ele, idx) in jjrapList[0].jjr"
            :key="idx"
            @click="selseJjrFun(0, idx)"
          >
            {{ ele.holidaysName }}
          </div>
        </div>
      </div>
      <div class="bottom">
        <div class="tianjia" @click="tainajiTimeFun(0)">添加</div>
        <div
          class="riqiWarp"
          v-for="(ietlee, idd) in jjrapList[0].jjr[leftSeleNow].holidaysDayList"
          :key="idd"
        >
          <el-date-picker
            v-model="jjrapList[0].jjr[leftSeleNow].holidaysDayList[idd]"
            type="date"
            placeholder="选择日期"
            format="yyyy 年 MM 月 dd 日"
            value-format="yyyy-MM-dd"
            disabled
          >
          </el-date-picker>
          <i
            @click="
              deleteFun(jjrapList[0].jjr[leftSeleNow].holidaysDayList[idd])
            "
            class="el-icon-error"
          ></i>
        </div>
      </div>
    </div>
    <!-- 右 -->
    <div class="left">
      <div class="top">
        <div class="title">
          <i class="el-icon-date"></i>{{ jjrapList[1].year }}年
        </div>
        <div class="jieriWarp">
          <div
            :class="rightSeleNow == idx ? 'jieri seleJierl' : 'jieri'"
            v-for="(ele, idx) in jjrapList[1].jjr"
            :key="idx"
            @click="selseJjrFun(1, idx)"
          >
            {{ ele.holidaysName }}
          </div>
        </div>
      </div>
      <div class="bottom">
        <div class="tianjia" @click="tainajiTimeFun(1)">添加</div>
        <div
          class="riqiWarp"
          v-for="(ietlee, idd) in jjrapList[1].jjr[rightSeleNow]
            .holidaysDayList"
          :key="idd"
        >
          <el-date-picker
            v-model="jjrapList[1].jjr[rightSeleNow].holidaysDayList[idd]"
            type="date"
            placeholder="选择日期"
            format="yyyy 年 MM 月 dd 日"
            value-format="yyyy-MM-dd"
            disabled
          >
          </el-date-picker>
          <i
            @click="
              deleteFun(jjrapList[1].jjr[rightSeleNow].holidaysDayList[idd])
            "
            class="el-icon-error"
          ></i>
        </div>
      </div>
    </div>
    <!-- 弹窗 -->
    <el-dialog
      title="选择时间"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      custom-class="timeDialog"
      width="500px"
    >
      <el-date-picker
        v-model="timeVal"
        type="date"
        placeholder="选择日期"
        format="yyyy 年 MM 月 dd 日"
        value-format="yyyy-MM-dd"
      >
      </el-date-picker>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="sureFun">确 定</el-button>
      </div>
    </el-dialog>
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
import { holidayDate, saveHoliday, deleteDay } from "../api/index";
import login from "./login.vue";
export default {
  name: "Home",
  components: { login },
  data() {
    return {
      jjrapList: [
        {
          year: "2024",
          jjr: [
            {
              holidaysName: "元旦",
              holidaysDate: [],
            },
            {
              holidaysName: "春节",
              holidaysDate: [],
            },
            {
              holidaysName: "清明节",
              holidaysDate: [],
            },
            {
              holidaysName: "劳动节",
              holidaysDate: [],
            },
            {
              holidaysName: "端午节",
              holidaysDate: [],
            },
            {
              holidaysName: "中秋节",
              holidaysDate: [],
            },
            {
              holidaysName: "国庆节",
              holidaysDate: [],
            },
          ],
        },
        {
          year: "2025",
          jjr: [
            {
              holidaysName: "元旦",
              holidaysDate: [],
            },
            {
              holidaysName: "春节",
              holidaysDate: [],
            },
            {
              holidaysName: "清明节",
              holidaysDate: [],
            },
            {
              holidaysName: "劳动节",
              holidaysDate: [],
            },
            {
              holidaysName: "端午节",
              holidaysDate: [],
            },
            {
              holidaysName: "中秋节",
              holidaysDate: [],
            },
            {
              holidaysName: "国庆节",
              holidaysDate: [],
            },
          ],
        },
      ],
      leftSeleNow: 0,
      rightSeleNow: 0,
      dialogFormVisible: false,
      dialogFormVisibleLogin: false,
      loadingJjr: false,
      timeVal: "",
      nowTianjia: 0,
    };
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      this.loadingJjr = true;
      holidayDate().then((res) => {
        // console.log(res, "9090");
        if (res.status == 200) {
          this.jjrapList = res.data.object;
          // console.log(this.jjrapList, "jjrapList");
          this.loadingJjr = false;
        }
      }).catch(() => {
        this.loadingJjr = false;
      })
    },
    closeLoginDialog() {
      this.dialogFormVisibleLogin = false;
    },
    deleteFun(val) {
      let token = sessionStorage.getItem("token");
      if (token && token != null && token != undefined) {
        deleteDay({ dayId: val }).then((res) => {
          // console.log(res, "删除");
          if (res.data.status == 0) {
            this.$message.success(res.data.object);
            this.init();
          } else {
            this.$message.error(res.data.object);
          }
        });
      } else {
        this.dialogFormVisibleLogin = true;
      }
    },
    sureFun() {
      if (this.timeVal) {
        // console.log(this.timeVal, this.nowTianjia ? "右边" : "左边");
        // console.log(this.jjrapList[this.nowTianjia].year);
        let obj = {
          holidaysName: "",
          holidaysDate: this.timeVal,
          yearDate: this.jjrapList[this.nowTianjia].year,
        };
        if (this.nowTianjia) {
          obj.holidaysName =
            this.jjrapList[this.nowTianjia].jjr[this.rightSeleNow].holidaysName;
          // console.log(
          //   this.jjrapList[this.nowTianjia].jjr[this.rightSeleNow].holidaysName
          // );
        } else {
          obj.holidaysName =
            this.jjrapList[this.nowTianjia].jjr[this.leftSeleNow].holidaysName;
          // console.log(
          //   this.jjrapList[this.nowTianjia].jjr[this.leftSeleNow].holidaysName
          // );
        }
        saveHoliday(obj).then((res) => {
          // console.log(res, "添加");
          if (res.data.status == 0) {
            this.$message.success(res.data.object);
            this.dialogFormVisible = false;
            this.init();
          } else {
            this.$message.error(res.data.object);
          }
        });
      } else {
        this.$message.warning("请选择日期");
      }
    },
    tainajiTimeFun(pd) {
      let token = sessionStorage.getItem("token");
      if (token && token != null && token != undefined) {
        this.nowTianjia = pd;
        this.timeVal = "";
        this.dialogFormVisible = true;
      } else {
        this.dialogFormVisibleLogin = true;
      }
    },
    selseJjrFun(pd, val) {
      if (pd) {
        this.rightSeleNow = val;
      } else {
        this.leftSeleNow = val;
      }
    },
  },
};
</script>
<style lang="scss" scoped>
.warpBox {
  width: 100%;
  height: 100%;
  // background-color: #f0f0f0;
  border-radius: 10px;
  display: flex;
  .left {
    width: 50%;
    padding: 0 30px;
    // background-color: hotpink;
    .top {
      border-radius: 100px;
      border: 1px solid #ccc;
      box-shadow: 2px 2px 2px 1px rgba(0, 0, 0, 0.2);
      padding: 20px;
      margin-bottom: 30px;
      .title {
        text-align: center;
        font-size: 26px;
        color: rgb(70, 131, 244);
        font-weight: bold;
        margin-bottom: 20px;
        .el-icon-date {
          font-size: 26px;
          margin: 0 5px;
        }
      }
      .jieriWarp {
        display: flex;
        .jieri {
          width: 130px;
          cursor: pointer;
          text-align: center;
          line-height: 50px;
          font-size: 22px;
          border-bottom: 3px solid transparent;
          margin: 0 10px 5px 10px;
        }
        .jieri:hover,
        .seleJierl {
          color: rgb(70, 131, 244);
          border-bottom: 3px solid rgb(70, 131, 244);
        }
      }
    }
    .bottom {
      .tianjia {
        width: 100px;
        line-height: 40px;
        text-align: center;
        font-size: 20px;
        border: 1px dashed rgb(70, 131, 244);
        background-color: #3490f81b;
        color: rgb(70, 131, 244);
        border-radius: 5px;
        cursor: pointer;
        float: left;
      }
      .tianjia:hover {
        background-color: #3490f82c;
      }
      .riqiWarp {
        float: left;
        position: relative;
        margin: 0 20px 10px 10px;
        /deep/ .el-input.is-disabled .el-input__inner {
          color: #000;
        }
        /deep/ .el-input__inner {
          font-size: 18px;
        }
        .el-icon-error {
          position: absolute;
          font-size: 22px;
          top: -10px;
          right: -10px;
          cursor: pointer;
          display: none;
        }
        .el-icon-error:hover {
          color: red;
        }
      }
      .riqiWarp:hover {
        .el-icon-error {
          display: block;
        }
      }
    }
  }
  .timeDialog {
    .el-date-editor.el-input {
      width: 100%;
    }
  }
}
</style>
