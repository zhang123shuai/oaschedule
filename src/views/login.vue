<template>
  <div class="loginWarp">
    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="用户登录" name="1">
        <el-form
          :model="ruleFormLogin"
          :rules="rulesLogin"
          ref="ruleFormLogin"
          label-width="100px"
          class="demo-ruleForm"
        >
          <el-form-item label="用户名" prop="username">
            <el-input v-model="ruleFormLogin.username"></el-input>
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input v-model="ruleFormLogin.password" show-password></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitFormLogin('ruleFormLogin')"
              >登录</el-button
            >
            <el-button @click="resetFormLogin('ruleFormLogin')">重置</el-button>
            <el-button @click="qx">取消</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
      <el-tab-pane label="用户注册" name="2">
        <el-form
          :model="ruleFormzc"
          :rules="ruleszc"
          ref="ruleFormzc"
          label-width="100px"
          class="demo-ruleForm"
        >
          <el-form-item label="用户名" prop="username">
            <el-input v-model="ruleFormzc.username"></el-input>
          </el-form-item>
          <el-form-item label="密码" prop="password">
            <el-input v-model="ruleFormzc.password" show-password></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitFormzc('ruleFormzc')"
              >注册</el-button
            >
            <el-button @click="resetFormzc('ruleFormzc')">重置</el-button>
            <el-button @click="qx">取消</el-button>
          </el-form-item>
        </el-form>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script>
import { authlogin, authsign } from "../api/index";
export default {
  data() {
    return {
      activeName: "1",
      //   登录
      ruleFormLogin: {
        username: "",
        password: "",
      },
      rulesLogin: {
        username: [
          { required: true, message: "请输入用户名", trigger: "blur" },
        ],
        password: [{ required: true, message: "请输入密码", trigger: "blur" }],
      },
      //   注册
      ruleFormzc: {
        username: "",
        password: "",
      },
      ruleszc: {
        username: [
          { required: true, message: "请输入用户名", trigger: "blur" },
        ],
        password: [{ required: true, message: "请输入密码", trigger: "blur" }],
      },
    };
  },
  methods: {
    handleClick(tab, event) {
      this.ruleFormLogin = {
        username: "",
        password: "",
      };
      this.ruleFormzc = {
        username: "",
        password: "",
      };
    },
    // 登录
    submitFormLogin(ruleFormLogin) {
      this.$refs[ruleFormLogin].validate((valid) => {
        if (valid) {
          authlogin(this.ruleFormLogin).then((res) => {
            if (res.data.status == 0) {
              sessionStorage.setItem("token", res.data.object.token);
              sessionStorage.setItem("username", res.data.object.username);
              this.$store.state.username = res.data.object.username;
              this.$message.success("登陆成功");
              this.ruleFormLogin = {
                username: "",
                password: "",
              };
              this.ruleFormzc = {
                username: "",
                password: "",
              };
              this.qx();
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
    resetFormLogin(ruleFormLogin) {
      this.$refs[ruleFormLogin].resetFields();
    },
    // 注册
    submitFormzc(ruleFormzc) {
      this.$refs[ruleFormzc].validate((valid) => {
        if (valid) {
          authsign(this.ruleFormzc).then((res) => {
            if (res.data.status == 0) {
              this.$message.success(res.data.object);
              this.ruleFormLogin = {
                username: "",
                password: "",
              };
              this.ruleFormzc = {
                username: "",
                password: "",
              };
              this.activeName = "1";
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
    resetFormzc(ruleFormzc) {
      this.$refs[ruleFormzc].resetFields();
    },
    qx() {
      this.activeName = "1";
      this.$emit("closeLoginDialog");
    },
  },
};
</script>

<style>
</style>