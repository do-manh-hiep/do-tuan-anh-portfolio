export interface MarqueeVideoItem {
  id: string;
  posterUrl: string;
  mp4Url: string;
  webmUrl: string;
  videoIds: [string, string];
}

export interface SkillItem {
  id: string;
  nodeId?: string;
  wId: string;
  iconUrl: string;
  titleLines: [string, string];
}

export interface WorkVideoItem {
  id: string;
  title: string;
  cardClass: string;
  cardWId: string;
  bgWId: string;
  videoId: string;
  posterUrl: string;
  mp4Url: string;
  webmUrl: string;
  hoverWId: string;
  iconBlockWId: string;
  iconBigWId: string;
  headlineWId: string;
  lineSmallWId: string;
}

export interface DecorativeLine {
  wId: string;
  className: string;
}

export interface WorkRowGroup {
  id: string;
  containerClass: string;
  leadingLines: DecorativeLine[];
  trailingLines: DecorativeLine[];
  items: WorkVideoItem[];
}

export interface VideoPopupItem {
  id: string;
  className: string;
  hiddenByDefault: boolean;
  embedId?: string;
  embedSrc: string;
  closeWId: string;
  closeIconUrl: string;
}

export const PLAY_ICON_URL =
  'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa42983afee22b16186f9ea_Play%20White.svg';

const CLOSE_YELLOW_ICON_URL =
  'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa4298357288340f38bce11_Close%20Circle%20Yellow.svg';

const CLOSE_DEFAULT_ICON_URL =
  'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa15cd1fcb049205c1ff9df_Close%20Circle.svg';

export const PROFILE_DATA = {
  firstName: 'ilya',
  lastName: 'lisi',
  bio: "From the very first moment that I laid my hands on a camera I felt it. I felt like I can stop time, freeze it and frame it. Since then I managed to learn to look at other people's dreams, create and compress them into a dream that they can share with others.",
  avatarUrl:
    'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa4114442147a1c4cbae5f6_ilya.png',
  fullName: 'ILYA LISI',
  phone: '+972549475797',
  email: 'ilyalisi@gmail.com',
  location: 'Tel Aviv, Israel',
  socials: [
    {
      id: 'instagram',
      href: 'https://www.instagram.com/ilyalisi/',
      iconUrl:
        'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa42983c7149515bc614070_Instagram.svg',
    },
    {
      id: 'youtube',
      href: 'https://www.youtube.com/channel/UCry8VVGaBf8k7eJKK_xc8Fw/videos?view_as=subscriber',
      iconUrl:
        'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa42983655f3e92691537ea_YouTube.svg',
    },
  ],
  footerCredit: {
    href: 'https://tenelisi.webflow.io/',
    logoUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa15ee04b125231faa1c825_Logo.svg',
    text: 'made by tene & Lisi',
  },
};

export const MARQUEE_VIDEOS: MarqueeVideoItem[] = [
  {
    id: 'marquee-video-1',
    posterUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77be9661b5b762f07a1_2-poster-00001.jpg',
    mp4Url:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77be9661b5b762f07a1_2-transcode.mp4',
    webmUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77be9661b5b762f07a1_2-transcode.webm',
    videoIds: [
      '6d3f502b-c109-a4e1-0914-81fcd34f32ab-video',
      '6d8d1669-3d97-42ff-20c7-1220fdea3705-video',
    ],
  },
  {
    id: 'marquee-video-2',
    posterUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77535e46e1fd71b8fe4_1-poster-00001.jpg',
    mp4Url:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77535e46e1fd71b8fe4_1-transcode.mp4',
    webmUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77535e46e1fd71b8fe4_1-transcode.webm',
    videoIds: [
      '6d3f502b-c109-a4e1-0914-81fcd34f32dc-video',
      '6d8d1669-3d97-42ff-20c7-1220fdea370a-video',
    ],
  },
  {
    id: 'marquee-video-3',
    posterUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b7810ba64ed53eef569b_3-poster-00001.jpg',
    mp4Url:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b7810ba64ed53eef569b_3-transcode.mp4',
    webmUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b7810ba64ed53eef569b_3-transcode.webm',
    videoIds: [
      '6d3f502b-c109-a4e1-0914-81fcd34f330d-video',
      '6d8d1669-3d97-42ff-20c7-1220fdea370f-video',
    ],
  },
  {
    id: 'marquee-video-4',
    posterUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b78935e46e075d1b8fec_4-poster-00001.jpg',
    mp4Url:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b78935e46e075d1b8fec_4-transcode.mp4',
    webmUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b78935e46e075d1b8fec_4-transcode.webm',
    videoIds: [
      '6d3f502b-c109-a4e1-0914-81fcd34f333e-video',
      '6d8d1669-3d97-42ff-20c7-1220fdea3714-video',
    ],
  },
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'creative-concept',
    wId: 'ce6855ff-c877-9f6a-7e04-a1a7c26ebc6c',
    iconUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa3cf99d464fe2c7231c4a1_Speaker.svg',
    titleLines: ['cREATIVE', 'cONCEPT'],
  },
  {
    id: 'video-filming',
    wId: '6c8822f9-72a6-7f6b-9cd4-d4e4e8c8d2de',
    iconUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa3cf99f4bea968b0405cf7_Video%20Film.svg',
    titleLines: ['Video', 'Filming'],
  },
  {
    id: 'drone-photography',
    nodeId: 'w-node-b70d2968-d949-74af-9345-001e380698ac-cf7a091e',
    wId: 'b70d2968-d949-74af-9345-001e380698ac',
    iconUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa3cf9a8b467d0da69f24a4_Drone.svg',
    titleLines: ['Drone', 'Photography'],
  },
  {
    id: 'video-editing',
    nodeId: 'w-node-f99b91f5-5c67-c23f-b261-79d2b86bbdb2-cf7a091e',
    wId: 'f99b91f5-5c67-c23f-b261-79d2b86bbdb2',
    iconUrl:
      'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa3cf99d68450a387ee54d7_Player.svg',
    titleLines: ['Video', 'Editing'],
  },
];

export const WORK_ROWS: WorkRowGroup[] = [
  {
    id: 'work-row-1',
    containerClass: 'container-ver w-container',
    leadingLines: [
      { wId: '029dfd41-b461-a42a-701a-2aa64d40f8b7', className: 'line-ver-abs' },
      { wId: '10bdc481-d86a-8975-ccbd-2b8ffe540eb3', className: 'line-ver right' },
      { wId: 'd8d484a1-106f-69be-7d9a-7f20b2787d28', className: 'line-hor origin-r' },
    ],
    trailingLines: [],
    items: [
      {
        id: 'we-are-trash',
        title: 'we are trash',
        cardClass: 'video-port left',
        cardWId: 'de5fbe13-14ae-d266-eaa5-ded9a8cf11a1',
        bgWId: 'de5fbe13-14ae-d266-eaa5-ded9a8cf11a2',
        videoId: 'de5fbe13-14ae-d266-eaa5-ded9a8cf11a2-video',
        posterUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77535e46e1fd71b8fe4_1-poster-00001.jpg',
        mp4Url:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77535e46e1fd71b8fe4_1-transcode.mp4',
        webmUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77535e46e1fd71b8fe4_1-transcode.webm',
        hoverWId: '9ee545f9-28a1-8b9d-b5a0-bd40dccdfb02',
        iconBlockWId: '9ee545f9-28a1-8b9d-b5a0-bd40dccdfb03',
        iconBigWId: '9ee545f9-28a1-8b9d-b5a0-bd40dccdfb04',
        headlineWId: '9ee545f9-28a1-8b9d-b5a0-bd40dccdfb07',
        lineSmallWId: '9ee545f9-28a1-8b9d-b5a0-bd40dccdfb0a',
      },
      {
        id: 'hurt',
        title: 'hurt',
        cardClass: 'video-port right',
        cardWId: '1a3deb7f-1150-4483-80e7-986548d7e6cc',
        bgWId: '1a3deb7f-1150-4483-80e7-986548d7e6cd',
        videoId: '1a3deb7f-1150-4483-80e7-986548d7e6cd-video',
        posterUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b7810ba64ed53eef569b_3-poster-00001.jpg',
        mp4Url:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b7810ba64ed53eef569b_3-transcode.mp4',
        webmUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b7810ba64ed53eef569b_3-transcode.webm',
        hoverWId: '984ccae1-d67b-32b6-d1d1-f984e4fcc32a',
        iconBlockWId: '984ccae1-d67b-32b6-d1d1-f984e4fcc32b',
        iconBigWId: '984ccae1-d67b-32b6-d1d1-f984e4fcc32c',
        headlineWId: '984ccae1-d67b-32b6-d1d1-f984e4fcc32f',
        lineSmallWId: '984ccae1-d67b-32b6-d1d1-f984e4fcc332',
      },
    ],
  },
  {
    id: 'work-row-2',
    containerClass: 'container-ver right w-container',
    leadingLines: [
      { wId: 'abbe7382-dcb7-7078-5037-febf67fce28c', className: 'line-ver left' },
      { wId: 'abbe7382-dcb7-7078-5037-febf67fce28d', className: 'line-hor' },
    ],
    trailingLines: [
      { wId: 'ef4e3a98-3927-9fab-ad86-1b388d0fd946', className: 'line-ver-abs top' },
      { wId: '2a87e57b-7325-11ba-129a-5f87b59e8511', className: 'line-ver-abs' },
    ],
    items: [
      {
        id: 'happines',
        title: 'Happines',
        cardClass: 'video-port right half',
        cardWId: 'abbe7382-dcb7-7078-5037-febf67fce28e',
        bgWId: 'abbe7382-dcb7-7078-5037-febf67fce28f',
        videoId: 'abbe7382-dcb7-7078-5037-febf67fce28f-video',
        posterUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77be9661b5b762f07a1_2-poster-00001.jpg',
        mp4Url:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77be9661b5b762f07a1_2-transcode.mp4',
        webmUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b77be9661b5b762f07a1_2-transcode.webm',
        hoverWId: 'd97cb24a-d893-6a11-270e-d4368accbbd7',
        iconBlockWId: 'd97cb24a-d893-6a11-270e-d4368accbbd8',
        iconBigWId: 'd97cb24a-d893-6a11-270e-d4368accbbd9',
        headlineWId: 'd97cb24a-d893-6a11-270e-d4368accbbdc',
        lineSmallWId: 'd97cb24a-d893-6a11-270e-d4368accbbdf',
      },
      {
        id: 'time-to-sacrifice',
        title: 'Time To Sacrifice',
        cardClass: 'video-port',
        cardWId: '22418c32-acb7-566c-adbd-a0d6c5bee491',
        bgWId: '22418c32-acb7-566c-adbd-a0d6c5bee492',
        videoId: '22418c32-acb7-566c-adbd-a0d6c5bee492-video',
        posterUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b78935e46e075d1b8fec_4-poster-00001.jpg',
        mp4Url:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b78935e46e075d1b8fec_4-transcode.mp4',
        webmUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa2b78935e46e075d1b8fec_4-transcode.webm',
        hoverWId: '3cc2daf1-28a8-0a4d-0553-994042e025c0',
        iconBlockWId: '3cc2daf1-28a8-0a4d-0553-994042e025c1',
        iconBigWId: '3cc2daf1-28a8-0a4d-0553-994042e025c2',
        headlineWId: '3cc2daf1-28a8-0a4d-0553-994042e025c5',
        lineSmallWId: '3cc2daf1-28a8-0a4d-0553-994042e025c8',
      },
    ],
  },
  {
    id: 'work-row-3',
    containerClass: 'container-ver right w-container',
    leadingLines: [
      { wId: '17b7af9a-54bd-d9c7-2886-394df080e281', className: 'line-ver right' },
      { wId: '17b7af9a-54bd-d9c7-2886-394df080e282', className: 'line-hor origin-r' },
    ],
    trailingLines: [
      { wId: '3e6dd83a-cb08-ca0b-eb32-577ebd44146f', className: 'line-ver-abs top' },
    ],
    items: [
      {
        id: 'make-up',
        title: 'make up',
        cardClass: 'video-port right half',
        cardWId: '17b7af9a-54bd-d9c7-2886-394df080e283',
        bgWId: '17b7af9a-54bd-d9c7-2886-394df080e284',
        videoId: '17b7af9a-54bd-d9c7-2886-394df080e284-video',
        posterUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa4238d4a3653a8a5482e6f_6 (1)-poster-00001.jpg',
        mp4Url:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa4238d4a3653a8a5482e6f_6 (1)-transcode.mp4',
        webmUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa4238d4a3653a8a5482e6f_6 (1)-transcode.webm',
        hoverWId: '17b7af9a-54bd-d9c7-2886-394df080e285',
        iconBlockWId: 'ff09df8e-7ef8-30c3-9734-dc80719da466',
        iconBigWId: 'a6b4df4e-9244-3cf2-4da8-3baece87991c',
        headlineWId: '17b7af9a-54bd-d9c7-2886-394df080e287',
        lineSmallWId: '17b7af9a-54bd-d9c7-2886-394df080e28a',
      },
      {
        id: 'armonot',
        title: 'armonot',
        cardClass: 'video-port',
        cardWId: '17b7af9a-54bd-d9c7-2886-394df080e28b',
        bgWId: '17b7af9a-54bd-d9c7-2886-394df080e28c',
        videoId: '17b7af9a-54bd-d9c7-2886-394df080e28c-video',
        posterUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa4237f29f58ddc75386374_5 (1)-poster-00001.jpg',
        mp4Url:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa4237f29f58ddc75386374_5 (1)-transcode.mp4',
        webmUrl:
          'https://cdn.prod.website-files.com/5fa15cd1fcb0499dd11ff9b1/5fa4237f29f58ddc75386374_5 (1)-transcode.webm',
        hoverWId: 'e7ece64a-afd9-e143-226e-66d778c3220f',
        iconBlockWId: 'e7ece64a-afd9-e143-226e-66d778c32210',
        iconBigWId: 'e7ece64a-afd9-e143-226e-66d778c32211',
        headlineWId: 'e7ece64a-afd9-e143-226e-66d778c32214',
        lineSmallWId: 'e7ece64a-afd9-e143-226e-66d778c32217',
      },
    ],
  },
];

export const VIDEO_POPUPS: VideoPopupItem[] = [
  {
    id: 'popup-armonot',
    className: 'pop-up-2 armonot',
    hiddenByDefault: true,
    embedSrc:
      '//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FnNx8Gb6Vl9s%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DnNx8Gb6Vl9s&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FnNx8Gb6Vl9s%2Fhqdefault.jpg&key=c4e54deccf4d4ec997a64902e9a30300&type=text%2Fhtml&schema=youtube',
    closeWId: 'd4b7c51e-e402-f6eb-5fef-d2466e701584',
    closeIconUrl: CLOSE_YELLOW_ICON_URL,
  },
  {
    id: 'popup-laura',
    className: 'pop-up-2 laura',
    hiddenByDefault: true,
    embedSrc:
      '//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2F-p76rRQ-yvY%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D-p76rRQ-yvY&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2F-p76rRQ-yvY%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube',
    closeWId: '7305b771-2511-e67b-1fbc-a2c43808bcee',
    closeIconUrl: CLOSE_YELLOW_ICON_URL,
  },
  {
    id: 'popup-hurt',
    className: 'pop-up-2 hurt',
    hiddenByDefault: true,
    embedId: 'Video-embed',
    embedSrc:
      '//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2F1nScRyTsNI4%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3D1nScRyTsNI4&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2F1nScRyTsNI4%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube',
    closeWId: 'f7897431-c6a8-a12c-3b3b-feb9bd87f9eb',
    closeIconUrl: CLOSE_YELLOW_ICON_URL,
  },
  {
    id: 'popup-time',
    className: 'pop-up-2 time',
    hiddenByDefault: true,
    embedSrc:
      '//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2Fz9NaadcgDxY%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3Dz9NaadcgDxY&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2Fz9NaadcgDxY%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube',
    closeWId: '15ae1eca-bd14-9667-4916-7b51df84afb4',
    closeIconUrl: CLOSE_YELLOW_ICON_URL,
  },
  {
    id: 'popup-make-up',
    className: 'pop-up-2 make-up',
    hiddenByDefault: true,
    embedSrc:
      '//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FCVRbnjB-gO8%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DCVRbnjB-gO8&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FCVRbnjB-gO8%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube',
    closeWId: '42a34fc0-ed1e-1d5b-74f0-1827ddd58e4a',
    closeIconUrl: CLOSE_YELLOW_ICON_URL,
  },
  {
    id: 'popup-trash',
    className: 'pop-up-2 trash',
    hiddenByDefault: true,
    embedSrc:
      '//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FZRnGxwJ5dM8%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DZRnGxwJ5dM8&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FZRnGxwJ5dM8%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube',
    closeWId: '18f38d12-9758-860f-c747-736ba1db4bb8',
    closeIconUrl: CLOSE_YELLOW_ICON_URL,
  },
  {
    id: 'popup-mor',
    className: 'pop-up-mor',
    hiddenByDefault: false,
    embedSrc:
      '//cdn.embedly.com/widgets/media.html?src=https%3A%2F%2Fwww.youtube.com%2Fembed%2FFJOCymGOqPw%3Ffeature%3Doembed&display_name=YouTube&url=https%3A%2F%2Fwww.youtube.com%2Fwatch%3Fv%3DFJOCymGOqPw&image=https%3A%2F%2Fi.ytimg.com%2Fvi%2FFJOCymGOqPw%2Fhqdefault.jpg&key=96f1f04c5f4143bcb0f2e68c87d65feb&type=text%2Fhtml&schema=youtube',
    closeWId: 'b757ae89-a7d3-fd97-603c-034ae45faebf',
    closeIconUrl: CLOSE_DEFAULT_ICON_URL,
  },
];