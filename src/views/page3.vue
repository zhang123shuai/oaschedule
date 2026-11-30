<template>
  <div class="warpBox">
    <div class="btnWarp">
      <div class="searchWarp">
        <div class="inputWarp">
          <div class="nameWarp">姓名：</div>
          <el-input placeholder="请输入姓名" v-model="searchVal" clearable>
          </el-input>
        </div>
        <el-button @click="chaxunFun">查询</el-button>
        <el-button type="primary" @click="addFun">新增</el-button>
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
        <el-table-column prop="historyCount" label="历史值班次数">
        </el-table-column>
        <el-table-column prop="dutyDate" label="最近值班时间">
        </el-table-column>
        <el-table-column label="操作" width="150">
          <template slot-scope="scope">
            <el-button type="text" size="small" @click="editFun(scope.row)"
              >编辑</el-button
            >
            <el-button
              type="text"
              class="delText"
              size="small"
              @click="deleteFun(scope.row)"
              >删除</el-button
            >
          </template>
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
    <!-- 新增 -->
    <el-dialog
      :title="titleTc"
      :visible.sync="dialogFormVisible"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      width="30%"
    >
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        label-width="70px"
      >
        <el-form-item label="姓名：" prop="name">
          <el-input v-model="ruleForm.name"></el-input>
        </el-form-item>
        <el-form-item label="部门：" prop="department">
          <el-input v-model="ruleForm.department"></el-input>
        </el-form-item>
        <el-form-item label="职位：" prop="position">
          <el-input v-model="ruleForm.position"></el-input>
        </el-form-item>
        <el-form-item label="联系方式：" prop="phone" label-width="100px">
          <el-input v-model="ruleForm.phone"></el-input>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false">取 消</el-button>
        <el-button type="primary" @click="submitForm('ruleForm')"
          >确 定</el-button
        >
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
import { getPersonnel, savePersonnel, deleteId } from "../api/index";
import login from "./login.vue";
export default {
  name: "Home",
  components: { login },
  data() {
    return {
      searchVal: "",
      pageNum: 1,
      pageSize: 10,
      total: 100,
      dialogFormVisible: false,
      dialogFormVisibleLogin: false,
      ruleForm: {
        name: "",
        department: "",
        position: "",
        phone: "",
      },
      bianjiVal: {},
      titleTc: "新增人员",
      rules: {
        name: [{ required: true, message: "请输入姓名", trigger: "blur" }],
        department: [
          { required: true, message: "请输入部门", trigger: "blur" },
        ],
        position: [{ required: true, message: "请输入职位", trigger: "blur" }],
        phone: [{ required: true, message: "请输入联系方式", trigger: "blur" }],
      },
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
      getPersonnel(obj).then((res) => {
        if (res.status == 200) {
          this.tableData = res.data.object;
          this.total = res.data.total;
        }
      });
    },
    closeLoginDialog() {
      this.dialogFormVisibleLogin = false;
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          let obj = JSON.parse(JSON.stringify(this.ruleForm));
          if (this.titleTc == "编辑人员") {
            obj.id = this.bianjiVal.id;
          }
          savePersonnel(obj).then((res) => {
            if (res.data.status == 0) {
              this.$message.success(res.data.object);
              this.dialogFormVisible = false;
              // this.pageNum = 1;
              // this.pageSize = 10;
              this.init();
            } else {
              this.$message.error(res.data.object);
            }
          });
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    editFun(val) {
      let token = sessionStorage.getItem("token");
      if (token && token != null && token != undefined) {
        this.titleTc = "编辑人员";
        this.ruleForm = JSON.parse(JSON.stringify(val));
        this.bianjiVal = val;
        this.dialogFormVisible = true;
      } else {
        this.dialogFormVisibleLogin = true;
      }
    },
    deleteFun(val) {
      let token = sessionStorage.getItem("token");
      if (token && token != null && token != undefined) {
        deleteId({ id: val.id }).then((res) => {
          if (res.data.status == 0) {
            this.$message.success(res.data.object);
            // this.pageNum = 1;
            // this.pageSize = 10;
            if (this.tableData.length == 1) {
              this.pageNum =
                this.pageNum == 1 ? this.pageNum : this.pageNum - 1;
            }
            this.init();
          } else {
            this.$message.error(res.data.object);
          }
        });
      } else {
        this.dialogFormVisibleLogin = true;
      }
    },
    addFun() {
      let token = sessionStorage.getItem("token");
      if (token && token != null && token != undefined) {
        this.titleTc = "新增人员";
        this.ruleForm = {
          name: "",
          department: "",
          position: "",
          phone: "",
        };
        this.dialogFormVisible = true;
      } else {
        this.dialogFormVisibleLogin = true;
      }
    },
    chaxunFun() {
      this.init();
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
      width: 500px;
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
      padding: 13.5px 0;
    }
    /deep/ .delText {
      color: red;
    }
    .el-button {
      margin: 0 20px 0 0;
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
