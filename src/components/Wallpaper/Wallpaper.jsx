import wallpaper from './../../assets/img/wallpaper.jpg'
import './Wallpaper.scss'

export default function Wallpaper() {
  return (
    <>
        <div className='wallpaper-container position-fixed d-flex top-0 buttom-0 end-0 start-0'>
            <img className='wallpaper' src={wallpaper} alt="Wallpaper" />
        </div>
    </>
  )
}
