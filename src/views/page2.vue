<template>
  <div class="warpBox">
    <div class="btnWarp">
      <div class="searchWarp">
        <div class="inputWarp">
          <div class="nameWarp">姓名：</div>
          <el-input placeholder="请输入姓名" v-model="searchVal" clearable>
          </el-input>
        </div>
        <el-button>查询</el-button>
      </div>
    </div>
    <div class="tableWarp">
      <el-table
        :data="tableData"
        stripe
        style="width: 100%"
        height="calc(100% - 50px)"
      >
        <el-table-column prop="name" label="姓名"> </el-table-column>
        <el-table-column prop="department" label="部门"> </el-table-column>
        <el-table-column prop="position" label="职位"> </el-table-column>
        <el-table-column prop="phone" label="联系方式"> </el-table-column>
        <el-table-column prop="yearDate" label="年份"> </el-table-column>
        <el-table-column prop="holidaysName" label="节假日名称">
        </el-table-column>
        <el-table-column prop="arrangeDate" label="节假日时间">
        </el-table-column>
      </el-table>
      <div class="pageWarp">
        <el-pagination
          background
          @size-change="handleSizeChange"
          @current-change="handleCurrentChange"
          :current-page.sync="pageNum"
          :page-sizes="[10, 20, 50, 100]"
          :page-size="pageSize"
          layout="total, sizes, prev, pager, next, jumper"
          :total="total"
        >
        </el-pagination>
      </div>
    </div>
  </div>
</template>

<script>
import { getDetails } from "../api/index";
export default {
  name: "Home",
  components: {},
  data() {
    return {
      searchVal: "",
      pageNum: 1,
      pageSize: 10,
      total: 100,
      tableData: [],
    };
  },
  watch: {
    searchVal: {
      handler() {
        this.init();
      },
      deep: true,
      immediate: true,
    },
  },
  mounted() {
    this.init();
  },
  methods: {
    init() {
      let obj = {
        pageNum: this.pageNum,
        pageSize: this.pageSize,
        sousuo: this.searchVal,
      };
      getDetails(obj).then((res) => {
        if (res.status == 200) {
          this.tableData = res.data.object;
          this.total = res.data.total;
        }
      });
    },
    handleSizeChange(val) {
      this.pageSize = val;
      this.init();
      // console.log(`每页 ${val} 条`);
    },
    handleCurrentChange(val) {
      this.pageNum = val;
      this.init();
      // console.log(`当前页: ${val}`);
    },
  },
};
</script>
<style lang="scss" scoped>
.warpBox {
  width: 100%;
  height: 100%;
  background-color: #f0f0f0;
  border-radius: 10px;
  .btnWarp {
    height: 40px;
    .searchWarp {
      width: 420px;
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
    width: 98%;
    height: calc(100% - 40px);
    padding-top: 20px;
    margin: 0 auto;
    /deep/ .el-table {
      border-radius: 10px;
    }
    /deep/ .el-table .el-table__cell {
      padding: 19px 0;
    }
    .pageWarp {
      text-align: right;
      padding: 10px 20px 0 0;
      /deep/.number {
        background-color: #fff;
      }
    }
  }
}
</style>
