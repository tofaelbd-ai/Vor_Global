// Private files, served only through /api/file after sign-in. Add new archive items here (admin only) .
module.exports = {
  guide: { type: 'application/pdf', file: 'guide', name: 'Vor_Global_Team_Portal_User_Guide.pdf', who: 'user' },
  guide_html: { type: 'text/html; charset=utf-8', file: 'guide_html', name: 'guide.html', who: 'user' },
  ny2027_thumb: { type: 'image/jpeg', file: 'ny2027_thumb', name: 'ny2027-thumb.jpg', who: 'admin' },
  ny2027_image: { type: 'image/png', file: 'ny2027_image', name: 'Vor_Global_NewYear_2027_Image.png', who: 'admin' },
  ny2027_video: { type: 'video/mp4', file: 'ny2027_video', name: 'Vor_Global_NewYear_2027_Animation.mp4', who: 'admin' }
};
// The Archive page lists these items for the admin.
module.exports.ARCHIVE = [
  { id: 'ny2027', title: 'Happy New Year 2027', when: 'Shown on the website from 31 December 2026 to 4 January 2027',
    text: 'May every dawn of 2027 bring you new strength, honest partnerships and horizons that keep widening.', thumb: 'ny2027_thumb',
    replay: '?ny=1', files: [ { label: 'Greeting image (PNG)', key: 'ny2027_image' }, { label: 'Greeting video (MP4)', key: 'ny2027_video' } ] }
];
