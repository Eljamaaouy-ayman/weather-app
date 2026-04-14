import { Card } from 'react-bootstrap'
import styles from './weather.module.scss'
import Cloudy from '../Svgs/Cloudy'
import DefaultWeather from '../Svgs/DefaultWeather'
import LightRain from '../Svgs/LightRain'
import Rainy from '../Svgs/Rainy'
import Sunny from '../Svgs/Sunny'
import SunnyRainy from '../Svgs/SunnyRainy'
import SvgHoc from '../Svgs/SvgHoc'
import Thermometer from '../Svgs/Thermometer'
import Time from '../Svgs/Time'
import Wind from '../Svgs/Wind'
import Windy from '../Svgs/Windy'
import PositionSvg from '../Svgs/PositionSvg'

export const Weather = () => {
    return (
        <>
            <Card className={styles.container}>
                <Card.Body>
                    <Card.Title> Casablanca , MA 
                        <PositionSvg width='15' height='15' color={'rgba(255,255,255,0.6)'}></PositionSvg>
                    <div className={styles.date}>
                            <div>15h22min</div>
                            <div>
                                <Time width='15' height='15'></Time>
                            </div>
                        </div>
                    </Card.Title>
                    <Card.Text as={'div'} className={styles.weather_infos}>
                        <div>
                        <DefaultWeather></DefaultWeather>
                        </div>
                        <div className={styles.temperature}>
                            <div>35 º C
                                <Thermometer></Thermometer>
                            </div>

                        </div>
                        <div>
                            good morning Casablanca
                            <div className={styles.separator}></div>
                        </div>
                        <div className={styles.infos}>
                            <div className={styles.border_right}>
                                <div><DefaultWeather width='25' height='25' color='#fff'></DefaultWeather></div>
                                <div>sunrise</div>
                                <div>8:00 AM</div>
                            </div>
                            <div className={styles.border_right}>
                                <div> <Wind></Wind></div>
                                <div>wind</div>
                                <div>08m/s</div>
                            </div>
                            <div>
                                <div> <Thermometer color='#fff' width='25' height='25'></Thermometer></div>
                                <div>temp</div>
                                <div>35 º C</div>
                            </div>
                        </div>
                    </Card.Text>
                </Card.Body>
            </Card>
        </>
    )
}