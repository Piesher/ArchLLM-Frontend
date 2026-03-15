/**
 * 纯数据逻辑层：和 Vue 页面彻底剥离。
 * 等师姐的接口文档发来后，你只需要修改这里面的代码（替换成真实的 axios/fetch 请求），
 * 前端的 .vue 文件几乎不需要做任何改动。
 */

export const agentService = {
  // 模拟：发送用户输入的内容
  async sendChatMessage(message: string, files?: File[]) {
    console.log('[逻辑层] 准备发送数据:', message);
    if (files) {
      console.log('[逻辑层] 包含附件:', files);
    }

    // TODO: 师姐接口好之后，在这里写 POST 请求
    // const response = await fetch('师姐给的API地址', { ... });
    
    // 假装网络请求，延迟 1.5 秒后返回成功结果
    return new Promise<{status: string, reply: string}>((resolve) => {
      setTimeout(() => {
        resolve({
          status: 'success',
          reply: '这里是建筑学大模型智能体的回复：您发送的请求我已收到，正在为您分析古人求存的建筑智慧...'
        });
      }, 1500);
    });
  },

  // 模拟：获取任务队列状态
  async checkTaskStatus(taskId: string) {
    console.log('[逻辑层] 查询任务状态 ID:', taskId);
    // TODO: 师姐接口好之后，在这里写 GET 请求
    return { status: 'processing', progress: 50 };
  }
};