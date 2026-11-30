<template>
  <div class="warp">
    <div class="left">
      <div class="img"><img src="@/assets/logo.png" alt="" /></div>
      <el-menu
        default-active="2"
        class="el-menu-vertical-demo"
        background-color="#545c64"
        text-color="#fff"
        active-text-color="#ffd04b"
        @select="handleSelect"
      >
        <el-menu-item index="1">
          <i class="el-icon-s-home"></i>
          <span slot="title">page1</span>
        </el-menu-item>
        <el-menu-item index="2">
          <i class="el-icon-menu"></i>
          <span slot="title">page2</span>
        </el-menu-item>
        <el-menu-item index="3">
          <i class="el-icon-date"></i>
          <span slot="title">page3</span>
        </el-menu-item>
        <el-menu-item index="4">
          <i class="el-icon-news"></i>
          <span slot="title">page4</span>
        </el-menu-item>
      </el-menu>
    </div>
    <div class="right">
      <router-view />
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      activeIndex: "1",
    };
  },
  methods: {
    handleSelect(key, keyPath) {
      this.activeIndex = key;
      //   console.log(key, keyPath);
      if (this.activeIndex == 1) {
        this.$router.push("/page1");
      } else if (this.activeIndex == 2) {
        this.$router.push("/page2");
      } else if (this.activeIndex == 3) {
        this.$router.push("/page3");
      } else if (this.activeIndex == 4) {
        this.$router.push("/page4");
      }
    },
  },
};
</script>

<style scoped lang="scss">
.warp {
  width: 100%;
  height: 100%;
  display: flex;
  .left {
    width: 300px;
    height: 100%;
    background-color: #545c64;
    .img {
      padding: 5px 10px;
      border-bottom: 1px solid #ccc;
      img {
        width: 100%;
        height: 50px;
      }
    }
  }
  .right {
    width: calc(100% - 300px);
    height: 100%;
    padding: 10px 20px;
  }
}
</style>