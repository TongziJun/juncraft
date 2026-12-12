---
layout: page
title: 管理团队
description: 认识一下JUNCRAFT服务器的管理员们
---

<script setup>
import { VPTeamPage, VPTeamPageTitle, VPTeamMembers, VPTeamPageSection } from 'vitepress/theme'

// 核心管理团队数据 - 已更新头像和GitHub
const coreMembers = [
  {
    avatar: '/images/team/tongzijun233.jpg',
    name: 'tongzijun233',
    title: '服主 | 创始人',
    desc: '服务器奠基人，负责整体运营与技术架构。六年Minecraft社区管理经验，坚信“纯粹的生存才是最好的玩法”。',
    org: 'JUNCRAFT',
    orgLink: 'https://mc.juncraft.xyz/',
    links: [
      { icon: 'github', link: 'https://github.com/TongziJun' },
    ]
  },
  {
    avatar: '/images/team/bailing.jpg',
    name: 'BAILING',
    title: '管理员 | 技术',
    desc: '负责技术维护、插件编辑与服务器事务管理，经服主授权持有后台权限。',

  },
  {
    avatar: '/images/team/nakibomanager.jpg',
    name: 'NakiboManager',
    title: '管理员 | 合作伙伴',
    desc: 'Nakibo Team团长，长期与JUNCRAFT进行深入合作，随着JUNCRAFT与Nakibo Team的联系愈发密切，他为JUNCRAFT服务器做出了许多重要贡献。',

  },
  {
    avatar: '/images/team/wuw111.jpg',
    name: 'wuw111',
    title: '管理员 | 合作伙伴',
    desc: 'UCRAFT服主，与JUNCRAFT-BE进行长期合作，为服务器管理体系搭建与其它方面的建设工作做出重要贡献，为服务器提供众多有益建议，推动服务器持续向前发展。',

  },
  {
    avatar: '/images/team/yunnuoo.jpg',
    name: 'YunNuoo',
    title: '管理员 | 建筑师审核',
    desc: '负责建筑师权限审核，曾打造多个周目地标建筑，致力于提升服务器的建筑审美，在服务器管理组真空时期为服务器做出巨大贡献。',

  },
  {
    avatar: '/images/team/kumumu114514.jpg',
    name: 'KuMuMu114514',
    title: '管理员 | 社区协调',
    desc: '协调员，负责处理玩家纠纷、意见收集与跨团队沟通。以耐心和公正著称的“和事佬”。',

  },
  {
    avatar: '/images/team/gezi1917.jpg',
    name: 'GeZi1917',
    title: '管理员 | 社区协调',
    desc: '服务器元老，2020年加入服务器，目前在考学不咋管事。',

  }
]

</script>

<VPTeamPage>
  <VPTeamPageTitle>
    <template #title>
      <span style="font-size: 36px; background: linear-gradient(120deg, #E53935, #FFB300); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
        管理团队
      </span>
    </template>
    <template #lead>
      JUNCRAFT 的管理团队是一群热爱Minecraft、热爱社区的玩家。我们来自各行各业，但都怀着同一个目标：<strong>为大家打造一个纯粹、自由、有归属感的生存服务器。</strong> 我们不是高高在上的“管理者”，而是玩家的伙伴。
    </template>
  </VPTeamPageTitle>

  <!-- 核心团队展示 -->
  <VPTeamMembers
    :members="coreMembers"
    size="medium"
  />

  <!-- 如果你想展示团队理念或加入方式，可以添加一个自定义区块 -->
  <VPTeamPageSection>
    <template #title>成为我们的一员</template>
    <template #lead>
      管理团队并非一成不变。如果你在社区中表现活跃、乐于助人，并且愿意为服务器贡献一份力量，欢迎在官方群内联系我们。我们期待有责任心、有耐心的你加入！
    </template>
  </VPTeamPageSection>

</VPTeamPage>

<style>
/* 自定义团队页面样式，与首页配色保持一致 */
.vp-doc .VPTeamPageTitle .title {
  line-height: 1.2;
  margin-bottom: 8px;
}

.vp-doc .VPTeamPageTitle .lead {
  max-width: 750px;
  margin: 0 auto;
  color: var(--vp-c-text-2);
  font-size: 18px;
}

/* 让团队成员卡片更美观 */
.VPTeamMembers .container {
  gap: 24px;
}

.VPTeamMembers .member {
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: transform 0.2s, box-shadow 0.2s;
}

.VPTeamMembers .member:hover {
  transform: translateY(-5px);
  box-shadow: 0 12px 25px rgba(229, 57, 53, 0.18);
}

/* 团队介绍区块样式 */
.VPTeamPageSection .title {
  font-size: 28px;
  margin-bottom: 16px;
  color: var(--vp-c-brand-1);
}

.VPTeamPageSection .lead {
  font-size: 18px;
  max-width: 800px;
  margin: 0 auto;
}

/* 确保头像显示正常 */
.VPTeamMembers .member .avatar img {
  object-fit: cover;
  border-radius: 50%;
}
</style>
