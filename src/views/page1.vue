<template>
  <div class="warpBox">
    <div class="leftWarp">
      <div class="tit">节假日安排</div>
      <div :class="nowSeleJjr == i ? 'jjrWarp sele' : 'jjrWarp'" v-for="(item, i) in jjrapList" :key="i"
        @click="seleJjrFun(i)">
        {{ item }}
      </div>
    </div>
    <div class="rightWarp" v-loading="loadingValue">
      <div class="riLeft">
        <div class="dayAllWarp">
          共计<b><i>{{ tuiJianList.length }}</i></b>天
        </div>
        <div class="tabLeft">
          <div>
            <div :class="nowSeleYear == i ? 'shu seleShu' : 'shu'" v-for="(item, i) in paibanYearList" :key="i"
              @click="seleYearFun(i)">
              {{ item }}年排班情况
            </div>
          </div>
          <div class="wqjjr">
            <div class="eleJjr" v-for="(item, i) in jjrapList" :key="i">
              {{ item }}
            </div>
          </div>
        </div>
      </div>
      <div class="riRight">
        <div class="tuijianWarp">
          <div :style="{ width: 174 * tuiJianList.length + 'px' }">
            <div class="wwaarrppa">
              <div class="peopleWarp" v-for="(item, i) in tuiJianList" @click="selePeopleZbFun(item)" :key="i">
                <p class="dataWarp">{{ item.arrangeDate }}</p>
                <p class="name">{{ item.name }}</p>
                <div class="tian">{{ item.historyCount }}</div>
              </div>
            </div>
            <div class="riqiPaiban" v-if="zbList.length > 0">
              <div class="wwaarrpp" v-for="(item, i) in zbList" :key="i">
                <div :class="ele.data ? 'peopleWarp riqi selezb' : 'peopleWarp riqi'
                  " v-for="(ele, i) in item.holidaysDateList" :key="i">
                  <p class="dataWarp">{{ ele.data }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    <!-- 弹窗选人 -->
    <el-dialog title="人员表" :visible.sync="dialogFormVisible" :close-on-click-modal="false"
      :close-on-press-escape="false" custom-class="peopleTable" width="75%">
      <!-- width="500px" -->
      <div class="btnWarp">
        <div class="searchWarp">
          <div class="inputWarp">
            <div class="nameWarp">姓名：</div>
            <el-input placeholder="请输入姓名" v-model="searchVal" clearable>
            </el-input>
          </div>
          <el-button @click="chaxunFun">查询</el-button>
        </div>
      </div>
      <div class="tableWarp">
        <el-table :data="tableData" stripe style="width: 100%" height="calc(100% - 20px)">
          <el-table-column prop="name" label="姓名"> </el-table-column>
          <el-table-column prop="department" label="部门"> </el-table-column>
          <el-table-column prop="position" label="职位"> </el-table-column>
          <el-table-column prop="phone" label="联系方式"> </el-table-column>
          <el-table-column prop="historyCount" label="历史值班次数">
          </el-table-column>
          <el-table-column prop="dutyDate" label="最近值班时间">
          </el-table-column>
          <el-table-column label="操作" width="150">
            <template slot-scope="scope">
              <el-button type="text" size="small" @click="xuanzeFun(scope.row)">选择</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="pageWarp">
        <el-pagination background @size-change="handleSizeChange" @current-change="handleCurrentChange"
          :current-page="pageNum" :page-sizes="[10, 20, 50, 100]" :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper" :total="total">
        </el-pagination>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <!-- <el-button type="primary">确 定</el-button> -->
      </div>
    </el-dialog>
    <!-- 登录 -->
    <el-dialog title="登录/注册" :visible.sync="dialogFormVisibleLogin" :close-on-click-modal="false"
      :close-on-press-escape="false" custom-class="peopleTable" width="30%">
      <login @closeLoginDialog="closeLoginDialog" />
    </el-dialog>
  </div>
</template>

<script>
import {
  getHistory,
  getRecommendation,
  getPersonnel,
  getYears,
  saveArrange,
} from "../api/index";
import login from "./login.vue";
export default {
  name: "Home",
  components: { login },
  props: {
    loadingPb: {
      type: Boolean,
      default: false
    }
  },
  data() {
    return {
      jjrapList: [
        "元旦",
        "春节",
        "清明节",
        "劳动节",
        "端午节",
        "中秋节",
        "国庆节",
      ],
      dialogFormVisible: false,
      dialogFormVisibleLogin: false,
      nowSeleJjr: 0,
      nowSeleYear: 0,
      zbList: [],
      tuiJianList: [],
      searchVal: "",
      pageNum: 1,
      pageSize: 10,
      total: 100,
      tableData: [],
      paibanYearList: [],
      nowTuijianPeople: {},
      loadingValue: false,
    };
  },
  watch: {
    searchVal: {
      handler() {
        this.getPeopleFun();
      },
      deep: true,
      immediate: true,
    },
    loadingPb: {
      handler(newVal, oldVal) {
        if (!newVal && oldVal) {
          console.log(newVal, oldVal, '1111111')
          this.getTuijianFun();
        }
      },
      immediate: true
    }
  },
  mounted() {
    // this.getTuijianFun(); //获取推荐人
    // this.getTableFun(); //获取表格
    this.getPeopleFun(); //人员表弹窗
    this.getYearFun(); //获取今后年
  },
  methods: {
    getTableFun() {
      this.loadingValue = true
      let obj = {
        year: this.paibanYearList[this.nowSeleYear],
        personnelEntityList: this.tuiJianList,
      };
      getHistory(obj).then((res) => {
        // console.log(res, "90909");
        if (res.status == 200) {
          this.zbList = res.data.object.zbList;
        }
        this.loadingValue = false
      }).catch(() => {
        this.loadingValue = false
      })
    },
    getTuijianFun() {
      let obj = {
        holidaysName: this.jjrapList[this.nowSeleJjr],
        yearDate: this.paibanYearList[this.nowSeleYear],
      };
      getRecommendation(obj).then((res) => {
        // console.log(res, "90909");
        if (res.status == 200) {
          this.tuiJianList = res.data.object;
          this.getTableFun();
        }
      });
    },
    getPeopleFun() {
      let obj = {
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        sousuo: this.searchVal,
      };
      getPersonnel(obj).then((res) => {
        if (res.status == 200) {
          this.tableData = res.data.object;
          this.total = res.data.total;
        }
      });
    },
    xuanzeFun(val) {
      let token = sessionStorage.getItem("token");
      if (token && token != null && token != undefined) {
        let obj = {
          yearDate: this.nowTuijianPeople.yearDate,
          holidaysName: this.nowTuijianPeople.holidaysName,
          holidaysDate: this.nowTuijianPeople.arrangeDate,
          name: val.name,
          position: val.position,
          department: val.department,
          phone: val.phone,
          userId: this.nowTuijianPeople.userId,
        };
        saveArrange(obj).then((res) => {
          // console.log(res, "选择");
          if (res.data.status == 0) {
            this.$message.success(res.data.object);
            this.dialogFormVisible = false;
            this.getTuijianFun();
          } else {
            this.$message.error(res.data.object);
          }
        });
      } else {
        this.dialogFormVisibleLogin = true;
      }
    },
    closeLoginDialog() {
      this.dialogFormVisibleLogin = false;
    },
    chaxunFun() {
      this.getPeopleFun();
    },
    selePeopleZbFun(val) {
      this.nowTuijianPeople = val;
      this.dialogFormVisible = true;
    },
    getYearFun() {
      getYears().then((res) => {
        // console.log(res, "00");
        if (res.status == 200) {
          this.paibanYearList = res.data.object;
          if (this.paibanYearList.length > 0) {
            this.nowSeleYear = 1;
          }
          this.getTuijianFun();
        }
      });
    },
    handleSizeChange(val) {
      this.pageSize = val;
      this.getPeopleFun();
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.pageNum = val;
      this.getPeopleFun();
      // console.log(`当前页: ${val}`);
    },
    seleJjrFun(val) {
      this.nowSeleJjr = val;
      this.getTuijianFun();
    },
    seleYearFun(val) {
      this.nowSeleYear = val;
      this.getTuijianFun();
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

  .leftWarp {
    width: 200px;
    height: 100%;
    border: 1px solid #ccc;

    .tit {
      line-height: 60px;
      text-align: center;
      font-size: 28px;
      font-weight: bold;
      border-bottom: 1px solid #ccc;
    }

    .jjrWarp {
      line-height: 60px;
      text-align: center;
      font-size: 24px;
      border-bottom: 1px solid #ccc;
      cursor: pointer;
    }

    .jjrWarp:hover,
    .sele {
      background-color: rgb(198, 226, 255);
      border-right: 5px solid #137ffc;
    }
  }

  .rightWarp {
    width: calc(100% - 202px);
    height: 100%;
    min-height: 300px;
    overflow: auto;
    display: flex;
    padding-top: 20px;

    .riLeft {
      width: 170px;

      .dayAllWarp {
        width: 170px;
        line-height: 130px;
        font-size: 22px;
        text-align: center;
        float: left;
        margin-bottom: 10px;

        i {
          font-size: 22px;
          margin: 0 5px;
        }
      }

      .tabLeft {
        width: 170px;
        display: flex;

        .shu {
          writing-mode: vertical-rl;
          transform: rotate(0deg);
          cursor: pointer;
          margin: 15px 10px;
          font-size: 24px;
          font-weight: bold;
        }

        .shu:hover,
        .seleShu {
          color: #137ffc;
        }

        .wqjjr {
          background-color: #33333317;
          width: 110px;
          border: 1px solid #999;

          .eleJjr {
            line-height: 85px;
            text-align: center;
            border-bottom: 1px solid #ccc;
            font-size: 22px;
          }
        }
      }
    }

    .riRight {
      width: calc(100% - 170px);

      .tuijianWarp {
        width: 100%;
        // height: 100%;
        overflow: auto;

        .wwaarrppa {
          display: flex;
          height: 130px;
        }

        .peopleWarp {
          width: 160px;
          height: 130px;
          font-size: 22px;
          text-align: center;
          border: 1px solid #999;
          border-radius: 10px;
          padding: 20px 0 0 0;
          margin-right: 14px;
          cursor: pointer;

          .dataWarp {
            font-size: 18px;
            margin-bottom: 5px;
          }

          .name {
            font-size: 24px;
            margin-bottom: 8px;
          }

          .tian {
            width: 60px;
            line-height: 25px;
            font-size: 18px;
            background-color: #ebd056;
            margin: 0 auto;
            border-radius: 10px;
            color: #fff;
          }
        }

        // .peopleWarp:hover {
        // background-color: rgb(198, 226, 255);
        // }
        // .xian {
        //   width: 94%;
        //   border-bottom: 1px solid #999;
        //   margin: 10px auto;
        // }
        .riqiPaiban {
          width: 100%;
          height: 100%;
          margin-top: 13px;

          .wwaarrpp {
            display: flex;
          }

          .wwaarrpp:last-child {
            .riqi {
              border-bottom: 1px solid #999;
            }
          }

          .riqi {
            height: 86px;
            border-radius: 0;
            border-left: none;
            border-right: none;
            border-bottom: none;
          }

          .peopleWarp {
            padding: 0;
          }

          .selezb {
            background-color: #3490f81b;
          }

          .dataWarp {
            line-height: 85px;
          }
        }
      }
    }
  }

  /deep/ .el-dialog__body {
    padding: 10px 20px;
  }

  .peopleTable {
    .btnWarp {
      height: 40px;

      .searchWarp {
        width: 400px;
        float: right;
        display: flex;
        padding-top: 10px;

        .inputWarp {
          width: 300px;
          display: flex;
          margin-right: 10px;

          .nameWarp {
            width: 70px;
            font-size: 18px;
            line-height: 40px;
          }
        }
      }
    }

    .tableWarp {
      height: 500px;
    }

    .pageWarp {
      text-align: right;
    }
  }
}
</style>
