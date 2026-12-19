import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'welcome', // 引导页
    component: () => import('@/views/public/WelcomeView.vue'),
  },
  {
    path: '/login',
    name: 'login', // 登录
    component: () => import('@/views/auth/LoginView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/registry',
    name: 'registry', // 注册
    component: () => import('@/views/auth/RegistryView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/forgot-password',
    name: 'forgot-password', // 忘记密码
    component: () => import('@/views/auth/ForgotPasswordView.vue'),
    meta: { guestOnly: true },
  },
  {
    path: '/onboarding/role',
    name: 'role-select', // 选择角色
    component: () => import('@/views/onboarding/RoleSelectView.vue'),
  },
  {
    path: '/onboarding/profile',
    name: 'profile-info', // 补充信息
    component: () => import('@/views/onboarding/ProfileInfoView.vue'),
  },
  {
    path: '/miniprogram',
    name: 'miniprogram', // 微信小程序介绍
    component: () => import('@/views/public/MiniProgramView.vue'),
  },

  {
    path: '/app',
    component: () => import('@/layouts/AppLayout.vue'),
    children: [
      {
        path: '',
        alias: 'dashboard',
        name: 'dashboard', // 首页 / 仪表盘
        component: () => import('@/views/app/DashboardView.vue'),
      },
      {
        path: 'career/explore',
        name: 'career-explore', // 职业探索
        component: () => import('@/views/career/CareerExploreView.vue'),
      },
      {
        path: 'companies/:companyId',
        name: 'company-analysis', // 公司分析
        component: () => import('@/views/companies/CompanyAnalysisView.vue'),
        props: true,
      },
      {
        path: 'learning',
        name: 'learning', // 学习大页
        component: () => import('@/views/learning/LearningOverviewView.vue'),
      },
      {
        path: 'learning/plans/:planId',
        name: 'learning-plan', // 学习计划
        component: () => import('@/views/learning/LearningPlanView.vue'),
        props: true,
      },
      {
        path: 'learning/plans/:planId/lessons/:lessonId',
        name: 'lesson', // 学习课程
        component: () => import('@/views/learning/LessonView.vue'),
        props: true,
      },
      {
        path: 'resource',
        name: 'resource', // 资源广场
        component: () => import('@/views/learning/ResourceView.vue'),
      },
      {
        path: 'learning/plans/:planId/assessments/:assessmentId',
        name: 'assessment', // 评估
        component: () => import('@/views/learning/AssessmentView.vue'),
        props: true,
      },
      {
        path: 'projects',
        name: 'project-list', // 项目列表
        component: () => import('@/views/projects/ProjectListView.vue'),
      },
      {
        path: 'projects/:projectId',
        name: 'project-detail', // 项目细节
        component: () => import('@/views/projects/ProjectDetailView.vue'),
        props: true,
      },
      {
        path: 'projects/:projectId/interview',
        name: 'project-interview', // 项目阶段面试
        component: () => import('@/views/interviews/ProjectInterviewView.vue'),
        props: true,
      },
      {
        path: 'resume',
        name: 'resume', // 简历
        component: () => import('@/views/resume/ResumeView.vue'),
      },
      {
        path: 'resume/:resumeId/edit',
        name: 'resume-edit', // 简历编辑
        component: () => import('@/views/resume/ResumeEditView.vue'),
        props: true,
      },
      {
        path: 'experience',
        name: 'experience', // 面经分享
        component: () => import('@/views/experience/ExperienceView.vue'),
      },
      {
        path: 'interview',
        name: 'interview', // 模拟面试
        component: () => import('@/views/interviews/InterviewView.vue'),
      },
      {
        path: 'interviews/:sessionId/live',
        name: 'interview-live', // 正式模拟面试
        component: () => import('@/views/interviews/LiveInterviewView.vue'),
        props: true,
      },
      {
        path: 'interviews/:sessionId/report',
        name: 'interview-report', // 模拟面试报告生成
        component: () => import('@/views/interviews/InterviewReportView.vue'),
        props: true,
      },
      {
        path: 'settings/profile',
        name: 'profile-settings', // 个人中心
        component: () => import('@/views/settings/ProfileSettingsView.vue'),
      },
    ],
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  },
})

export default router
